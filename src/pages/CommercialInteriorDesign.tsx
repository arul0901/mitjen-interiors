import React from 'react';
import { SERVICES_DATA } from '../data/servicesData';
import { EDITORIAL_PROJECTS } from '../data/editorialProjectsData';
import { ServicePageTemplate } from '../components/ServicePageTemplate';

export const CommercialInteriorDesign: React.FC = () => {
  const featuredCommercial =
    EDITORIAL_PROJECTS.find((p) => p.category === 'Commercial') ?? EDITORIAL_PROJECTS[0];
  const baseData = SERVICES_DATA['commercial-interior-design'];
  const data = {
    ...baseData,
    seo: {
      ...baseData.seo,
      h1: 'Commercial Interior Designers in Coimbatore',
    },
    hero: {
      ...baseData.hero,
      headline: 'Commercial Interior Designers in Coimbatore',
      supportingText: 'Commercial Interiors That Bring Your Business Space to Life',
      primaryCtaText: 'Discuss Your Commercial Interior Requirements',
      secondaryCtaText: 'Request a Consultation',
    },
    overview: {
      ...baseData.overview,
      title: 'Commercial Interiors That Bring Your Business Space to Life',
      leadParagraph:
        'Your commercial space is part of your business identity. It influences how customers experience your brand, how products are presented and how comfortably your team carries out daily activities. A well-planned interior brings these elements together through thoughtful design, practical layouts and a consistent visual direction.',
      bodyParagraphs: [
        "Mitjen Interiors provides commercial interior design solutions in Coimbatore, with a focus on understanding each business before developing its interior concept. With 15+ years of brand experience and experience across 2,000+ projects, the company works under the direction of V. Saravana Kumar, Owner of Mitjen Interiors.",
        "From initial space planning and 2D and 3D visualisation to custom design elements and turnkey execution options, each project is considered according to the property's dimensions, business requirements and intended use.",
        'Whether you are opening a new shop, planning a showroom or updating an existing commercial property, the first step is to develop a design that works for your business.',
      ],
    },
    faqsSection: {
      ...baseData.faqsSection,
      faqs: [
        {
          question: 'What does a commercial interior designer do?',
          answer:
            "A commercial interior designer plans the layout, functional areas, lighting, materials and visual elements of a business property. The design is developed according to the property's dimensions, business activities and intended customer experience.",
        },
        {
          question: 'How important is lighting in commercial interior design?',
          answer:
            'Lighting supports visibility, product presentation and the overall appearance of a commercial space. The arrangement should be planned according to the purpose of each area.',
        },
        {
          question: 'How long does a commercial interior project take?',
          answer:
            'The schedule depends on the property size, design requirements, material availability, and agreed execution activities. The expected timeline should be discussed after reviewing the project requirements.',
        },
        {
          question: 'Which materials are suitable for commercial interiors?',
          answer:
            'Material selection depends on the intended application, expected usage, moisture exposure, and maintenance requirements. Product specifications should be checked before approving the materials.',
        },
        {
          question: 'What should I check before approving a commercial interior quotation?',
          answer:
            'Review the design scope, materials, included activities, exclusions, payment terms and expected schedule. Make sure the quotation reflects the requirements discussed for your property.',
        },
      ],
    },
  };

  const customSpacesSection = {
    title: 'Commercial Interiors for Different Business Spaces',
    paragraphs: [
      'The design of a commercial property should reflect its purpose. The needs of a retail shop are different from those of a showroom, so the layout and visual direction should be developed accordingly.',
    ],
    cards: [
      {
        title: 'Retail Shop Interiors',
        paragraphs: [
          'A retail shop should make products easy to find and allow customers to browse comfortably. Product displays, pathways, billing areas and storage need to be arranged in a way that makes the most of the available floor space.',
        ],
        listHeading: 'The design should consider:',
        listItems: [
          'Product categories and display requirements.',
          'Customer movement between different sections.',
          'Visibility of important products.',
          'Convenient billing and staff areas.',
          'Storage requirements and available space.',
          'Colours, lighting and the overall shopping environment.',
        ],
        closingParagraph:
          'The aim is to create an organised retail space where the layout supports both product presentation and everyday business activities.',
      },
      {
        title: 'Showroom Interiors',
        paragraphs: [
          'A showroom should present products clearly and give visitors enough room to explore them. Its interior design needs to balance product visibility, visual presentation and comfortable movement.',
        ],
        listHeading: 'Important considerations include:',
        listItems: [
          'Display arrangements based on the products.',
          'Clear sections for different product categories.',
          'Suitable lighting for product presentation.',
          'Open areas for customer viewing.',
          'Coordinated colours, finishes and design details.',
          'Convenient movement between display sections.',
        ],
        closingParagraph:
          'A well-considered showroom layout helps the business present its products in a more organised and visually consistent environment.',
      },
      {
        title: 'Other Commercial Interior Requirements',
        paragraphs: [
          'Other business properties may require different arrangements for customer interaction, staff activities, work areas and storage.',
          'Rather than applying one standard layout, the design should be developed around the actual business activities, property conditions and agreed requirements.',
        ],
      },
    ],
  };

  const customSupportSection = {
    title: 'How to Plan a Interior Layout That Works',
    intro:
      'A good commercial layout should make the purpose of each area clear. Customers should be able to navigate the space comfortably, while staff should have convenient access to the areas they use regularly.',
    subHeading: 'Here are six important steps to consider:',
    cards: [
      {
        title: 'Understand the Business',
        description:
          'Identify the products or services offered, daily activities and customer requirements.',
      },
      {
        title: 'Measure the Property',
        description:
          'Review the usable floor area, entrances, windows, columns and other existing structural elements.',
      },
      {
        title: 'Identify Functional Zones',
        description:
          'Decide where display areas, customer sections, workspaces and storage should be located.',
      },
      {
        title: 'Plan Movement',
        description:
          'Consider how customers and staff will enter, move through and use different sections.',
      },
      {
        title: 'Coordinate the Design',
        description:
          'Review colours, lighting, finishes and interior elements as part of one overall concept.',
      },
      {
        title: 'Review Before Execution',
        description:
          'Use 2D and 3D designs to examine the proposed arrangement and discuss changes before work begins.',
      },
    ],
    note: 'The layout should respond to the actual property and business needs. A design that works for one shop may not be suitable for another.',
  };

  const customComparisonSection = {
    title: 'Creating a Commercial Interior That Reflects Your Brand',
    intro:
      'Customers experience a business through more than its products or services. The colours, finishes, lighting and overall appearance of the space also contribute to how they perceive the brand.',
    introParagraphs: [
      'Commercial interior design should translate the business identity into a physical environment.',
    ],
    cards: [
      {
        title: 'Brand Colours and Visual Identity',
        description:
          'Colours can help create a consistent appearance across different sections of the property. The selection should complement the business identity and the intended design direction.',
      },
      {
        title: 'Interior Style and Finishes',
        description:
          "Materials, textures and finishes influence the character of the space. They should be selected to create a coordinated appearance while considering the property's everyday use.",
      },
      {
        title: 'Product and Service Presentation',
        description:
          "Display areas and important visual sections should receive suitable attention. Their placement should make the business's products or services easy to notice and understand.",
      },
      {
        title: 'Customer Experience',
        description:
          'The overall arrangement should make the space comfortable to enter, explore and use. Clear pathways and well-organised sections contribute to a more convenient experience.',
      },
    ],
    outro: [],
    note: 'The goal is not simply to make a commercial property look attractive. It is to create an interior that feels consistent with the business and serves its purpose.',
  };

  const customProcessSection = {
    title: 'How Does Lighting Influence Commercial Interior Design?',
    paragraphs: [
      'Lighting affects the appearance, visibility and usability of a commercial space. Different areas may need different lighting arrangements depending on their purpose.',
    ],
    items: [
      { label: 'General Lighting', text: 'Provides overall illumination throughout the property.' },
      { label: 'Display Lighting', text: 'Draws attention to selected products and presentation areas.' },
      { label: 'Task Lighting', text: 'Provides focused illumination for specific work activities.' },
      { label: 'Natural Lighting', text: 'Makes use of available daylight while considering its direction and effect on the interior.' },
      { label: 'Decorative Lighting', text: 'Contributes to the visual character of selected areas.' },
    ],
    note: 'Lighting should be considered during the design stage rather than treated as a final decorative addition. Its placement and type should work with the layout, interior finishes and intended use of each area.',
  };

  const customExtraSections = [
    {
      title: 'Custom Design Elements for Commercial Interiors',
      intro:
        'Custom design elements can help a commercial space make better use of its dimensions and maintain a consistent interior appearance.',
      introParagraphs: [
        'Depending on the project, these may include selected display features, counters, storage solutions and other purpose-specific interior elements.',
        'Mitjen Interiors also uses German machinery for its production work, with CNC capabilities for selected cutting, shaping and detailing applications.',
      ],
      outro: [],
      note: 'The design and production requirements depend on the approved concept, selected material and intended application. Dimensions, finishes and construction details should be confirmed before production begins.',
    },
    {
      title: 'Which Materials and Finishes Are Suitable for Commercial Interiors?',
      intro:
        'The materials used in a commercial property should suit the application, expected usage, maintenance requirements and overall design.',
      introParagraphs: [
        'For example, the requirements of a decorative wall feature may differ from those of a frequently used counter or storage unit.',
      ],
      headers: ['Material or Finish', 'Possible Application', 'What to Consider'],
      rows: [
        ['MR Plywood', 'Selected furniture in relatively dry interior areas', 'Product grade and intended use'],
        ['BWR Plywood', 'Furniture applications with occasional moisture exposure', "Manufacturer's water-resistance specifications"],
        ['BWP Plywood', 'Components requiring greater moisture resistance', 'Product specifications and installation conditions'],
        ['Laminates', 'Selected furniture and interior surfaces', 'Surface finish, cleaning and expected wear'],
        ['Decorative Finishes', 'Selected design features and interior elements', 'Appearance, maintenance and suitability'],
      ],
      outro: [],
      checklistHeading: 'What Should You Check Before Selecting Materials?',
      checklistItems: [
        { label: 'Application', text: 'Where will the material be installed, and what purpose will it serve?' },
        { label: 'Usage', text: 'How frequently will the surface or component be used?' },
        { label: 'Maintenance', text: 'What cleaning and upkeep will it require?' },
        { label: 'Moisture Exposure', text: 'Is the area likely to encounter humidity or direct water contact?' },
        { label: 'Finish', text: 'Does the colour, texture and appearance complement the overall design?' },
        { label: 'Specifications', text: "Do the manufacturer's details match the intended application?" },
      ],
      note: 'MR, BWR and BWP plywood grades have different moisture-resistance characteristics. They should not be treated as interchangeable, and moisture resistance does not automatically mean waterproofing. The final selection should be based on verified product specifications and installation conditions.',
    },
    {
      title: 'Review Your Commercial Interior Through 2D and 3D Designs',
      intro:
        'Before execution begins, it is important to understand how the proposed design will fit into the available space. Reviewing the layout and visual appearance early gives business owners an opportunity to discuss changes before work progresses.',
      introParagraphs: [
        'Mitjen Interiors provides 2D and 3D design support for commercial interior projects.',
      ],
      cards: [
        {
          title: '2D Interior Design',
          description:
            'A 2D design presents the proposed floor layout and arrangement of different functional areas. It helps review how the available space is divided and how the sections connect.',
        },
        {
          title: '3D Interior Design',
          description:
            'A 3D design provides a visual representation of the proposed interiors. It helps review the overall appearance, colours, finishes, lighting concepts and placement of important design elements.',
        },
      ],
      outro: [],
      note: 'Before approving the design, review the functional areas, movement space, visual consistency and selected finishes. Confirm the important design decisions before execution.',
    },
    {
      title: 'Turnkey Commercial Interior Execution',
      intro:
        'Once the design is approved, the project moves towards the agreed execution stage. This involves confirming the requirements, materials, specifications and work to be carried out.',
      introParagraphs: [
        'Mitjen Interiors offers turnkey execution options for commercial interior projects.',
      ],
      checklistHeading: 'Depending on the agreed scope, the process may involve:',
      checklistItems: [
        'Finalising the design concept and layout.',
        'Reviewing the approved 2D and 3D designs.',
        'Confirming materials, finishes and specifications.',
        'Planning the agreed production and execution activities.',
        'Coordinating the work included in the project.',
        'Reviewing completed work against the approved design and scope.',
      ],
      outro: [],
      note: 'The exact activities included in a turnkey project may vary. Before starting, confirm the quotation or agreement, including the work covered, exclusions, material specifications, payment stages and responsibilities.',
    },
    {
      title: 'How Much Does Commercial Interior Design Cost in Coimbatore?',
      intro:
        'The cost of commercial interior design in Coimbatore depends on the property size, business requirements, design complexity, material selection and execution scope.',
      introParagraphs: [
        'A retail shop requiring a straightforward interior layout will have different requirements from a larger showroom with multiple display sections and customised design elements.',
      ],
      tableHeading: 'What Factors Affect Commercial Interior Costs?',
      headers: ['Cost Factor', 'How It Affects the Budget'],
      rows: [
        ['Property Size', 'Influences the amount of space and work involved'],
        ['Business Requirements', 'Determines the functional areas and design features needed'],
        ['Design Complexity', 'Detailed concepts and customised elements may require additional work'],
        ['Materials and Finishes', 'Different specifications and finishes have different costs'],
        ['Lighting Requirements', 'Depends on the planned arrangement and selected fixtures'],
        ['Custom Design Elements', 'Depends on dimensions, detailing and production requirements'],
        ['Design Scope', 'Depends on the agreed 2D and 3D design requirements'],
        ['Execution Scope', 'Depends on the activities included in the project'],
      ],
      outro: [],
      checklistHeading:
        'What Should You Prepare for a Commercial Interior Quotation? — Having basic project details ready can make the initial discussion more productive.',
      checklistItems: [
        'Property location in Coimbatore.',
        'Floor plan or available site measurements.',
        'Type of business and its main activities.',
        'Required functional areas.',
        'Preferred design style or reference images.',
        'Material and finish preferences, if decided.',
        'Approximate budget, if available.',
        'Expected project timeline.',
      ],
      note: 'When reviewing a quotation, check the design scope, material specifications, quantities, included work, exclusions and payment terms. Compare proposals based on the work involved rather than the final price alone.',
    },
    {
      title: 'Common Commercial Interior Design Mistakes to Avoid',
      intro:
        'A commercial interior needs to support the way a business operates. Overlooking practical requirements during the planning stage can affect customer experience, staff activities and the usability of the property.',
      introParagraphs: [
        'Here are eight mistakes worth avoiding.',
      ],
      swippable: true,
      cards: [
        {
          title: '1. Designing Without Understanding the Business',
          description:
            'A visually appealing layout may not work if it does not support the actual business activities. Identify the requirements of customers, staff and daily operations before developing the design.',
        },
        {
          title: '2. Poor Space Utilisation',
          description:
            'Leaving important areas unused or overcrowding other sections can make a property difficult to use. Plan the functional zones according to the available dimensions.',
        },
        {
          title: '3. Unclear Customer Movement',
          description:
            'Customers should be able to understand where to enter and how to access different sections. Review the movement paths before finalising the layout.',
        },
        {
          title: '4. Ignoring Brand Identity',
          description:
            'Colours, finishes and interior elements should contribute to a consistent visual direction. Choosing unrelated design elements can make the space feel disconnected.',
        },
        {
          title: '5. Treating Lighting as an Afterthought',
          description:
            'Lighting affects product presentation, visibility and the overall appearance of the interior. Consider lighting requirements alongside the layout and design concept.',
        },
        {
          title: '6. Choosing Materials Only for Appearance',
          description:
            'A finish may look suitable but may not be appropriate for its intended use. Consider maintenance, expected wear and installation conditions before selecting materials.',
        },
        {
          title: '7. Skipping the Design Review',
          description:
            'Moving into execution without reviewing the proposed design can lead to avoidable changes. Examine the 2D and 3D designs and confirm important details before work begins.',
        },
        {
          title: '8. Not Understanding the Project Quotation',
          description:
            'A quotation should explain the agreed work, material specifications, exclusions and payment terms. Clarify these details before approving the project.',
        },
      ],
      outro: [],
      note: 'How can you avoid these mistakes? Begin with clear business requirements and accurate property measurements. Review the layout, design direction, lighting and materials before confirming the execution scope.',
    },
    {
      title: 'How Long Does a Commercial Interior Project Take?',
      intro:
        'The duration of a commercial interior project depends on the property size, design requirements, material availability and agreed execution activities.',
      introParagraphs: [
        'A smaller commercial property may need a different schedule from a larger space with several functional areas and customised design elements.',
        'The expected timeline should be discussed after reviewing the property, finalising the design and confirming the project scope. Changes to approved designs or material selections may also affect the planned schedule.',
      ],
      outro: [],
    },
    {
      title: 'Our Commercial Interior Design Process',
      intro:
        'A structured process helps business owners understand how their commercial interior project progresses from the first discussion to execution.',
      processSteps: [
        {
          step: '01',
          title: 'Understanding Your Business',
          description:
            'We begin by discussing your business type, property details, operational requirements, preferred design direction and approximate budget. This helps establish the project objectives.',
        },
        {
          step: '02',
          title: 'Reviewing the Property',
          description:
            'The available floor area, site dimensions, entrances and existing conditions are reviewed to understand the opportunities and limitations of the space.',
        },
        {
          step: '03',
          title: 'Developing the Design Concept',
          description:
            'The layout and visual direction are developed around the business requirements. Functional zones, customer movement, colours, finishes and important design elements are considered.',
        },
        {
          step: '04',
          title: 'Preparing 2D and 3D Designs',
          description:
            'The proposed arrangement is presented through 2D and 3D design support. This allows you to review the layout and visual appearance before execution.',
        },
        {
          step: '05',
          title: 'Confirming Materials and Scope',
          description:
            'Materials, finishes, specifications and execution requirements are discussed. The agreed work and responsibilities should be documented before starting.',
        },
        {
          step: '06',
          title: 'Execution and Coordination',
          description:
            'The approved work is carried out according to the agreed scope and schedule. Any changes should be discussed and confirmed before implementation.',
        },
      ],
      outro: [],
    },
    {
      title: 'What Should You Check Before Choosing a Commercial Interior Designer?',
      intro:
        'Choosing an interior designer for a business property is an important decision. Look beyond attractive design images and understand how the company approaches planning, materials and project execution.',
      checklistHeading: 'Consider these points before making a decision:',
      checklistItems: [
        { label: 'Relevant Projects', text: 'Review genuine completed commercial projects and check whether the work is relevant to your type of business.' },
        { label: 'Design Approach', text: 'Understand how the proposed design reflects your business identity and operational requirements.' },
        { label: 'Space Planning', text: 'Check how the layout uses the available area and supports customer and staff movement.' },
        { label: 'Design Visualisation', text: 'Understand how 2D and 3D designs will help you review the proposed space.' },
        { label: 'Material Specifications', text: 'Check the materials and finishes included in the proposal.' },
        { label: 'Production Capabilities', text: 'Understand the machinery and methods used for the agreed custom design elements.' },
        { label: 'Execution Scope', text: 'Confirm which activities are included and which are excluded.' },
        { label: 'Quotation Details', text: 'Review quantities, specifications, payment terms and possible additional costs.' },
        { label: 'Project Communication', text: 'Understand who will coordinate the work and how changes will be handled.' },
      ],
      outro: [],
      note: 'A clear understanding of these points helps you compare proposals based on their suitability for your business rather than appearance or price alone.',
    },
    {
      title: 'What Makes Mitjen Interiors the Right Choice for Commercial Spaces?',
      intro:
        'Every commercial property has its own purpose, dimensions and design requirements. The completed project should reflect how the space is intended to function and how customers and staff use it.',
      introParagraphs: [
        'Explore selected commercial interior projects by Mitjen Interiors to see the design approach, spatial arrangements and interior details across different properties.',
      ],
      featuredProject: {
        title: featuredCommercial.title,
        propertyType: `${featuredCommercial.projectType} · ${featuredCommercial.city}`,
        rooms:
          featuredCommercial.gallery.map((g) => g.space).filter(Boolean).join(', ') ||
          featuredCommercial.scope,
        description: featuredCommercial.description,
        image: featuredCommercial.coverImage,
        link: '/projects?category=Commercial',
        ctaText: 'Explore Our Commercial Interior Work',
      },
      outro: [],
    },
    {
      title: 'Why Consider Mitjen Interiors for Commercial Interior Design?',
      intro:
        'Selecting an interior design company means finding a team that can understand the purpose of your property and develop a design around its actual requirements.',
      introParagraphs: [
        'Mitjen Interiors brings design planning, visualisation, custom design capabilities and execution options together for commercial spaces in Coimbatore.',
      ],
      stacked: true,
      cards: [
        {
          title: '15+ Years of Brand Experience',
          description:
            'Mitjen Interiors brings over 15 years of brand experience in interior design work. This provides background to its approach across different project requirements.',
        },
        {
          title: 'Experience Across 2,000+ Projects',
          description:
            'The company has experience across more than 2,000 projects, with exposure to different property layouts and design requirements.',
        },
        {
          title: '2D and 3D Design Support',
          description:
            'Proposed layouts and visual designs help business owners review the interior concept before execution and discuss important changes early.',
        },
        {
          title: 'German Machinery and CNC Capabilities',
          description:
            'German machinery supports selected production work, while CNC capabilities can be used for specific cutting, shaping and design detailing applications.',
        },
        {
          title: 'Turnkey Execution Options',
          description:
            'Design and agreed execution requirements can be discussed within a defined project scope. The included activities and responsibilities should be confirmed before starting.',
        },
      ],
      outro: [],
    },
    {
      title: 'Commercial Interior Designers Serving Coimbatore',
      intro:
        'Mitjen Interiors provides commercial interior design and execution options in Coimbatore for business spaces that need thoughtful layouts and coordinated design planning.',
      introParagraphs: [
        'Whether you are preparing a new retail space, planning a showroom or improving an existing commercial property, the design should begin with a clear understanding of the business and its requirements.',
        'From property assessment and design development to 2D and 3D visualisation and agreed execution work, Mitjen Interiors approaches each project according to its individual requirements.',
      ],
      outro: [],
    },
  ];

  const customBottomCta = {
    title: 'Make Your Commercial Space Work Better for Your Business',
    paragraphs: [
      'Your commercial space should communicate your business identity and support the way customers and staff use it.',
      'Discuss your requirements with Mitjen Interiors to explore a design direction based on your property, business activities and preferred style.',
      'Before the consultation, keep your floor plan or site measurements, business requirements and design references ready. These details can help establish a clearer starting point for the project.',
    ],
    addressHeading: 'Visit Mitjen Interiors',
    address:
      'Abullu Naidu Floor, Mill Compound, Srinagar, Kamarajar Road, Sri Ram Nagar, Alamelu Nagar, Varadharajapuram, Coimbatore, Tamil Nadu – 641015.',
    primaryCtaText: 'Discuss Your Commercial Interiors',
    secondaryCtaText: 'Request a Consultation',
  };

  return (
    <ServicePageTemplate
      data={data}
      hideLeadImage
      customSpacesSection={customSpacesSection}
      customSupportSection={customSupportSection}
      customComparisonSection={customComparisonSection}
      customProcessSection={customProcessSection}
      customExtraSections={customExtraSections}
      customBottomCta={customBottomCta}
    />
  );
};

export default CommercialInteriorDesign;
