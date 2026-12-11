import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

function localApiPlugin(): Plugin {
  return {
    name: "local-api-contact",
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), "");
      for (const [k, v] of Object.entries(env)) {
        if (process.env[k] === undefined) {
          process.env[k] = v;
        }
      }

      server.middlewares.use("/api/contact", async (req, res, next) => {
        if (req.url && req.url !== "/" && req.url !== "") {
          next();
          return;
        }

        // Reload .env on request in dev so .env edits take effect immediately
        const freshEnv = loadEnv(server.config.mode, process.cwd(), "");
        for (const [k, v] of Object.entries(freshEnv)) {
          process.env[k] = v;
        }

        const chunks: Buffer[] = [];
        req.on("data", (chunk: Buffer) => chunks.push(chunk));
        req.on("end", async () => {
          try {
            const rawBody = Buffer.concat(chunks).toString("utf8");
            const mod = await server.ssrLoadModule("/api/contact.ts");
            const handler = mod.default;

            const fakeReq = {
              method: req.method,
              headers: req.headers,
              body: rawBody,
            };

            const fakeRes = {
              statusCode: 200,
              setHeader(name: string, value: string) {
                res.setHeader(name, value);
              },
              status(code: number) {
                this.statusCode = code;
                res.statusCode = code;
                return this;
              },
              json(payload: unknown) {
                res.statusCode = this.statusCode;
                res.setHeader("Content-Type", "application/json");
                res.end(JSON.stringify(payload));
              },
            };

            await handler(fakeReq, fakeRes);
          } catch (err) {
            console.error("[local-api-contact]", err);
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ success: false, message: "Local API error" }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApiPlugin()],
  optimizeDeps: {
    include: ["gsap", "gsap/ScrollTrigger"],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "motion-gsap": ["framer-motion", "gsap"],
        },
      },
    },
  },
});
