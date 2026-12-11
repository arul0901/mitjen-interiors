import nodemailer from "nodemailer";
import { Pool as PgPool } from "pg";
import mysql from "mysql2/promise";

interface RateEntry {
  count: number;
  resetAt: number;
}

interface LeadPayload {
  source: string;
  scope: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  subject: string;
  message: string;
  ipAddress: string;
}

const WINDOW_SECONDS = 600;
const MAX_ATTEMPTS = 5;
const memoryStore = new Map<string, RateEntry>();

let pgPool: PgPool | null = null;
let mysqlPool: mysql.Pool | null = null;

function getClientIp(headers: Record<string, string | string[] | undefined>): string {
  const forwarded = headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim().length > 0) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = headers["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim().length > 0) {
    return realIp.trim();
  }
  return "unknown";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function checkRateLimit(ip: string): Promise<{
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    try {
      const key = `ratelimit:contact:${ip}`;
      const resp = await fetch(`${redisUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, WINDOW_SECONDS, "NX"],
          ["TTL", key],
        ]),
      });

      if (resp.ok) {
        const results = (await resp.json()) as Array<{ result: number }>;
        const count = Number(results?.[0]?.result ?? 1);
        const ttl = Math.max(1, Number(results?.[2]?.result ?? WINDOW_SECONDS));
        return {
          allowed: count <= MAX_ATTEMPTS,
          remaining: Math.max(0, MAX_ATTEMPTS - count),
          retryAfterSeconds: ttl,
        };
      }
    } catch {
      // Fall through to in-memory limiter if Upstash is unreachable.
    }
  }

  const now = Date.now();
  const existing = memoryStore.get(ip);

  if (!existing || now >= existing.resetAt) {
    memoryStore.set(ip, { count: 1, resetAt: now + WINDOW_SECONDS * 1000 });
    return {
      allowed: true,
      remaining: MAX_ATTEMPTS - 1,
      retryAfterSeconds: WINDOW_SECONDS,
    };
  }

  existing.count += 1;
  const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
  return {
    allowed: existing.count <= MAX_ATTEMPTS,
    remaining: Math.max(0, MAX_ATTEMPTS - existing.count),
    retryAfterSeconds,
  };
}

function getPgPool(connectionString: string): PgPool {
  if (!pgPool) {
    let normalizedUrl = connectionString;
    const isLocal = connectionString.includes("localhost") || connectionString.includes("127.0.0.1");
    try {
      const parsed = new URL(connectionString);
      parsed.searchParams.delete("sslmode");
      normalizedUrl = parsed.toString();
    } catch {
      // Keep original string if URL parsing fails
    }

    pgPool = new PgPool({
      connectionString: normalizedUrl,
      ssl: isLocal ? false : { rejectUnauthorized: false },
      max: 5,
    });
  }
  return pgPool;
}

function getMysqlPool(): mysql.Pool {
  if (!mysqlPool) {
    const dbUrl = process.env.DATABASE_URL?.trim();
    if (dbUrl && dbUrl.startsWith("mysql")) {
      mysqlPool = mysql.createPool(dbUrl);
    } else {
      mysqlPool = mysql.createPool({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || 3306),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : undefined,
        connectionLimit: 5,
      });
    }
  }
  return mysqlPool;
}

async function saveLeadToSql(lead: LeadPayload): Promise<string | number> {
  const dbUrl = process.env.DATABASE_URL?.trim() || "";
  const isPostgres =
    dbUrl.startsWith("postgres://") || dbUrl.startsWith("postgresql://");
  const isMysql =
    dbUrl.startsWith("mysql://") ||
    dbUrl.startsWith("mysql2://") ||
    Boolean(process.env.DB_HOST && process.env.DB_USER && process.env.DB_NAME);

  if (!isPostgres && !isMysql) {
    throw new Error(
      "SQL database is not configured. Set DATABASE_URL (PostgreSQL or MySQL) or DB_HOST/DB_USER/DB_PASSWORD/DB_NAME.",
    );
  }

  if (isPostgres) {
    const pool = getPgPool(dbUrl);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contact_leads (
        id BIGSERIAL PRIMARY KEY,
        source VARCHAR(80) NOT NULL DEFAULT 'Website Form',
        scope VARCHAR(120) DEFAULT '',
        name VARCHAR(160) NOT NULL,
        email VARCHAR(200) NOT NULL,
        phone VARCHAR(60) NOT NULL,
        city VARCHAR(120) DEFAULT '',
        subject VARCHAR(240) DEFAULT '',
        message TEXT NOT NULL,
        ip_address VARCHAR(80) DEFAULT '',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    const result = await pool.query<{ id: string }>(
      `INSERT INTO contact_leads (source, scope, name, email, phone, city, subject, message, ip_address)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id`,
      [
        lead.source,
        lead.scope,
        lead.name,
        lead.email,
        lead.phone,
        lead.city,
        lead.subject,
        lead.message,
        lead.ipAddress,
      ],
    );
    return result.rows[0]?.id ?? "saved";
  }

  const pool = getMysqlPool();
  await pool.query(`
    CREATE TABLE IF NOT EXISTS contact_leads (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      source VARCHAR(80) NOT NULL DEFAULT 'Website Form',
      scope VARCHAR(120) DEFAULT '',
      name VARCHAR(160) NOT NULL,
      email VARCHAR(200) NOT NULL,
      phone VARCHAR(60) NOT NULL,
      city VARCHAR(120) DEFAULT '',
      subject VARCHAR(240) DEFAULT '',
      message TEXT NOT NULL,
      ip_address VARCHAR(80) DEFAULT '',
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const [result] = await pool.execute<mysql.ResultSetHeader>(
    `INSERT INTO contact_leads (source, scope, name, email, phone, city, subject, message, ip_address)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      lead.source,
      lead.scope,
      lead.name,
      lead.email,
      lead.phone,
      lead.city,
      lead.subject,
      lead.message,
      lead.ipAddress,
    ],
  );
  return result.insertId;
}

async function sendEmailsViaGmailSmtp(lead: LeadPayload, leadId: string | number): Promise<void> {
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.trim();
  const clientEmail = (process.env.CLIENT_NOTIFICATION_EMAIL || gmailUser || "").trim();

  if (!gmailUser || !gmailPass) {
    throw new Error(
      "Gmail SMTP is not configured. Set GMAIL_USER and GMAIL_APP_PASSWORD environment variables.",
    );
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailPass,
    },
  });

  const safeName = escapeHtml(lead.name);
  const safeEmail = escapeHtml(lead.email);
  const safePhone = escapeHtml(lead.phone);
  const safeCity = escapeHtml(lead.city || "Not specified");
  const safeScope = escapeHtml(lead.scope || "General Inquiry");
  const safeSubject = escapeHtml(lead.subject);
  const safeMessage = escapeHtml(lead.message).replace(/\n/g, "<br />");
  const safeSource = escapeHtml(lead.source);

  const clientHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #e6dcc2; border-top: 4px solid #b59833; border-radius: 10px; overflow: hidden; background: #ffffff;">
      <div style="background: #faf8f0; padding: 20px 24px; border-bottom: 1px solid #ece2c6;">
        <p style="margin: 0 0 4px; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #8a7222; font-weight: bold;">New Lead #${escapeHtml(String(leadId))}</p>
        <h2 style="margin: 0; font-size: 20px; color: #141414;">${safeSubject}</h2>
      </div>
      <div style="padding: 22px 24px; color: #2a2824; font-size: 14px; line-height: 1.6;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
          <tr><td style="padding: 6px 0; font-weight: bold; width: 130px; color: #6c6555;">Source</td><td style="padding: 6px 0;">${safeSource}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold; color: #6c6555;">Name</td><td style="padding: 6px 0;">${safeName}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold; color: #6c6555;">Email</td><td style="padding: 6px 0;"><a href="mailto:${safeEmail}" style="color: #8a7222;">${safeEmail}</a></td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold; color: #6c6555;">Phone</td><td style="padding: 6px 0;"><a href="tel:${safePhone}" style="color: #8a7222;">${safePhone}</a></td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold; color: #6c6555;">Scope</td><td style="padding: 6px 0;">${safeScope}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold; color: #6c6555;">City</td><td style="padding: 6px 0;">${safeCity}</td></tr>
        </table>
        <div style="padding: 14px 16px; background: #faf8f0; border-left: 3px solid #b59833; border-radius: 6px;">
          <strong style="display: block; margin-bottom: 6px; color: #141414;">Message</strong>
          <div>${safeMessage}</div>
        </div>
      </div>
    </div>
  `;

  const leadHtml = `
    <div style="margin: 0; padding: 28px 16px; background-color: #f6f3ea; font-family: 'Helvetica Neue', Arial, sans-serif;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e6dcc2; border-radius: 14px; overflow: hidden;">
        <tr>
          <td style="height: 4px; background: linear-gradient(90deg, #8a7222 0%, #b59833 50%, #d4b95e 100%); font-size: 0; line-height: 0;">&nbsp;</td>
        </tr>
        <tr>
          <td style="background-color: #171614; padding: 28px 32px 24px;">
            <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #d4b95e; font-weight: 700;">
              Mitjen Interiors &middot; Coimbatore
            </p>
            <h1 style="margin: 0 0 6px; font-family: Georgia, 'Times New Roman', serif; font-size: 26px; font-weight: 500; line-height: 1.25; color: #ffffff;">
              Thank You for Your Enquiry, ${safeName}
            </h1>
            <p style="margin: 0; font-size: 13px; color: #c9c2b2; line-height: 1.5;">
              Your Vision. Our Craftsmanship. Thoughtfully Created.
            </p>
          </td>
        </tr>
        <tr>
          <td style="padding: 28px 32px 24px; color: #2a2824; font-size: 14px; line-height: 1.72;">
            <p style="margin: 0 0 14px; color: #171614; font-weight: 600;">
              Dear ${safeName},
            </p>
            <p style="margin: 0 0 14px;">
              Thank you for reaching out to <strong>Mitjen Interiors</strong>. We appreciate the opportunity to understand your interior design requirements and explore how we can bring your space to life.
            </p>
            <p style="margin: 0 0 20px;">
              Your consultation request has been received by our senior design team in Coimbatore. One of our interior specialists will connect with you within <strong>24 hours</strong> to discuss your property, functional priorities, preferred design direction, and timeline.
            </p>

            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #faf8f0; border: 1px solid #ece2c6; border-left: 3px solid #b59833; border-radius: 8px; margin-bottom: 22px;">
              <tr>
                <td style="padding: 18px 20px;">
                  <p style="margin: 0 0 12px; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #8a7222; font-weight: 700;">
                    Your Consultation Summary
                  </p>
                  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="font-size: 14px; line-height: 1.55;">
                    <tr>
                      <td style="padding: 5px 0; width: 110px; color: #6c6555; font-weight: 600; vertical-align: top;">Enquiry</td>
                      <td style="padding: 5px 0; color: #171614; font-weight: 500;">${safeSubject}</td>
                    </tr>
                    ${
                      lead.scope
                        ? `<tr>
                      <td style="padding: 5px 0; width: 110px; color: #6c6555; font-weight: 600; vertical-align: top;">Scope</td>
                      <td style="padding: 5px 0; color: #171614;">${safeScope}</td>
                    </tr>`
                        : ""
                    }
                    <tr>
                      <td style="padding: 5px 0; width: 110px; color: #6c6555; font-weight: 600; vertical-align: top;">Phone</td>
                      <td style="padding: 5px 0;"><a href="tel:${safePhone}" style="color: #8a7222; text-decoration: none; font-weight: 600;">${safePhone}</a></td>
                    </tr>
                    ${
                      lead.city
                        ? `<tr>
                      <td style="padding: 5px 0; width: 110px; color: #6c6555; font-weight: 600; vertical-align: top;">City</td>
                      <td style="padding: 5px 0; color: #171614;">${safeCity}</td>
                    </tr>`
                        : ""
                    }
                  </table>
                </td>
              </tr>
            </table>

            <p style="margin: 0 0 18px; color: #4a453c;">
              To make our initial conversation most productive, please feel free to keep your floor plan, approximate dimensions, or any reference inspirations handy. Should you wish to reach us sooner, you may reply directly to this email or contact our studio team on the direct lines below.
            </p>

            <p style="margin: 0 0 22px; color: #171614;">
              Warm regards,<br />
              <strong>Mitjen Interiors</strong><br />
              <span style="font-size: 13px; color: #6c6555;">Design &amp; Turnkey Interior Studio &middot; Coimbatore</span>
            </p>

            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="border-top: 1px solid #efe9d8; padding-top: 18px;">
              <tr>
                <td style="padding-top: 16px;">
                  <p style="margin: 0 0 6px; font-size: 13px; color: #171614;">
                    <strong>Studio Direct Line:</strong>
                    <a href="tel:+919444328555" style="color: #8a7222; text-decoration: none; font-weight: 600;">+91 94443 28555</a>
                    <span style="color: #b59833;">&nbsp;/&nbsp;</span>
                    <a href="tel:+918940555526" style="color: #8a7222; text-decoration: none; font-weight: 600;">+91 89405 55526</a>
                  </p>
                  <p style="margin: 0; font-size: 12px; color: #6c6555; line-height: 1.6;">
                    Abullu Naidu Floor, Mill Compound, Srinagar, Kamarajar Road, Sri Ram Nagar, Alamelu Nagar, Varadharajapuram, Coimbatore, Tamil Nadu &ndash; 641015.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </div>
  `;

  await Promise.all([
    // 1. Email to Client (Mitjen Interiors)
    transporter.sendMail({
      from: `"Mitjen Interiors Website" <${gmailUser}>`,
      to: clientEmail,
      replyTo: lead.email,
      subject: `[New Lead #${leadId}] ${lead.subject} — ${lead.name}`,
      html: clientHtml,
    }),
    // 2. Confirmation Email to Lead
    transporter.sendMail({
      from: `"Mitjen Interiors" <${gmailUser}>`,
      to: lead.email,
      replyTo: clientEmail,
      subject: `We received your enquiry — Mitjen Interiors`,
      html: leadHtml,
    }),
  ]);
}

export default async function handler(req: any, res: any): Promise<void> {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ success: false, message: "Method not allowed" });
    return;
  }

  const clientIp = getClientIp(req.headers ?? {});
  const limit = await checkRateLimit(clientIp);

  res.setHeader("X-RateLimit-Limit", String(MAX_ATTEMPTS));
  res.setHeader("X-RateLimit-Remaining", String(limit.remaining));

  if (!limit.allowed) {
    res.setHeader("Retry-After", String(limit.retryAfterSeconds));
    res.status(429).json({
      success: false,
      message:
        "Too many enquiries sent from this connection. Please wait a few minutes and try again.",
    });
    return;
  }

  const payload =
    typeof req.body === "string" ? JSON.parse(req.body) : (req.body ?? {});

  if (payload.botcheck) {
    res.status(200).json({ success: true });
    return;
  }

  const name = String(payload.name ?? "").trim();
  const email = String(payload.email ?? "").trim();
  const phone = String(payload.phone ?? "").trim();
  const city = String(payload.city ?? "").trim();
  const scope = String(payload.scope ?? "").trim();
  const source = String(payload.source ?? "Website Form").trim();
  const subject = String(
    payload.subject ?? `Mitjen ${scope || "Interior"} Consultation`,
  ).trim();
  const message = String(
    payload.message ??
      `${scope || "Interior"} consultation request from ${name} (${phone})${city ? ` in ${city}` : ""}.`,
  ).trim();

  if (!name || !phone || !email) {
    res.status(400).json({
      success: false,
      message: "Please provide your name, email address, and mobile number.",
    });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    res.status(400).json({
      success: false,
      message: "Please enter a valid email address.",
    });
    return;
  }

  const lead: LeadPayload = {
    source,
    scope,
    name,
    email,
    phone,
    city,
    subject,
    message,
    ipAddress: clientIp,
  };

  try {
    const leadId = await saveLeadToSql(lead);
    await sendEmailsViaGmailSmtp(lead, leadId);

    res.status(200).json({
      success: true,
      leadId,
      message:
        "Thank you! Your enquiry has been saved and a confirmation email has been sent.",
    });
  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : "Failed to process enquiry.";
    console.error("[/api/contact] Error:", errMsg);
    const isDev = process.env.NODE_ENV !== "production";
    res.status(500).json({
      success: false,
      message: isDev
        ? `Local API error: ${errMsg}`
        : "Unable to submit right now. Please call or WhatsApp +91 94443 28555.",
    });
  }
}
