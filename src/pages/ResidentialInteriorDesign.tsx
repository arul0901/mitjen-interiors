import React from 'react';
import { SERVICES_DATA } from '../data/servicesData';
import { EDITORIAL_PROJECTS } from '../data/editorialProjectsData';
import { ServicePageTemplate } from '../components/ServicePageTemplate';

export const ResidentialInteriorDesign: React.FC = () => {
  const featuredResidential =
    EDITORIAL_PROJECTS.find((p) => p.category === 'Residential') ?? EDITORIAL_PROJECTS[0];
  const baseData = SERVICES_DATA['residential-interior-design'];
  const data = {
    ...baseData,
    seo: {
      ...baseData.seo,
      h1: 'Residential Interior Designers in Coimbatore',
    },
    hero: {
      ...baseData.hero,
      headline: 'Residential Interior Designers in Coimbatore',
      supportingText:
        'Beautifully Planned Homes. Thoughtfully Designed Around Your Lifestyle',
      primaryCtaText: 'Discuss Your Home Interior Requirements',
      secondaryCtaText: 'Request a Consultation',
    },
    overview: {
      ...baseData.overview,
      title: 'Beautifully Planned Homes. Thoughtfully Designed Around Your Lifestyle',
      leadParagraph:
        'A well-designed home should do more than look attractive. It should make everyday activities easier, provide enough storage, use available space effectively and reflect the preferences of the people living there.',
      bodyParagraphs: [
        'At Mitjen Interiors, residential interior design is approached with a focus on practical planning, thoughtful furniture selection and the needs of each household. Under the direction of V. Saravana Kumar, the company brings together 15+ years of brand experience and experience across 2,000+ projects to plan residential spaces that balance appearance, comfort and everyday functionality.',
        'Based in Coimbatore, Mitjen Interiors provides interior design solutions for apartments, villas and independent houses, including space planning, 2D and 3D designs, custom furniture and turnkey execution options.',
        'Whether you are planning the interiors of a new home or improving selected rooms, the process begins with understanding your space, preferences and requirements.',
      ],
    },
    faqsSection: {
      ...baseData.faqsSection,
      faqs: [
        {
          question: 'What services do residential interior designers provide?',
          answer:
            "Residential interior design can include space planning, furniture layouts, storage planning, material selection and design visualisation. The exact services depend on the homeowner's requirements and the agreed project scope.",
        },
        {
          question: 'Is custom furniture better than modular furniture?',
          answer:
            'Neither option is automatically better. Modular furniture can suit compatible standard layouts, while custom furniture can be planned around specific room dimensions and storage requirements. The right choice depends on the space and intended use.',
        },
        {
          question: 'How long does it take to complete home interiors?',
          answer:
            "The schedule depends on the home's size, design complexity, furniture requirements, material availability and agreed execution scope. The expected timeline should be discussed after the project requirements are finalised.",
        },
        {
          question: 'What should I prepare before contacting an interior designer?',
          answer:
            'Keep your floor plan or room measurements ready, along with your property details, furniture requirements, preferred design direction, and approximate budget. These details help make the initial discussion more productive.',
        },
        {
          question: 'Which plywood grade is suitable for home interiors?',
          answer:
            "MR plywood is commonly considered for dry interior furniture, while BWR and BWP grades may be considered for areas with greater moisture exposure. The right choice depends on room conditions and the manufacturer's product specifications.",
        },
      ],
    },
  };

  const customSpacesSection = {
    title: 'Residential Interior Design for Every Space in Your Home',
    paragraphs: [
      'Every room has a different purpose. The living room needs comfortable seating and convenient movement. The kitchen needs an organised layout and accessible storage. Bedrooms require suitable furniture without making the available space feel crowded.',
      'Our residential interior planning considers room dimensions, furniture requirements, storage needs and how different areas connect with one another.',
    ],
    cards: [
      {
        title: 'Living Room Interiors',
        paragraphs: [
          'The living room is often where family members spend time together and welcome visitors. Furniture placement, television positioning, storage and walking space all influence how comfortably the room can be used.',
          'We plan living room interiors around these requirements, with options for custom TV units, furniture and storage solutions suited to the available space.',
        ],
      },
      {
        title: 'Kitchen Interiors',
        paragraphs: [
          'A practical kitchen should make cooking, cleaning and storage convenient. Cabinet arrangements, countertop space, appliance placement and access to work areas all contribute to its usability.',
          'Kitchen planning considers your cooking habits, storage requirements and room dimensions to develop an organised layout.',
        ],
      },
      {
        title: 'Bedroom and Wardrobe Interiors',
        paragraphs: [
          'A bedroom should provide comfort while making everyday storage easier. The position of the bed, wardrobe dimensions, bedside furniture and available floor space need to work together.',
          'We plan bedroom furniture and wardrobe arrangements around your room measurements and storage requirements, making practical use of the available space.',
        ],
      },
      {
        title: 'Dining Area and Custom Furniture',
        paragraphs: [
          'The dining area should provide comfortable seating and enough room for people to move around. Its arrangement should also connect naturally with nearby living and kitchen spaces.',
          'Where standard furniture dimensions do not suit the room, custom furniture can be considered to meet specific measurements, design preferences and storage needs.',
        ],
      },
    ],
  };

  const customSupportSection = {
    title: 'Home Interiors for Apartments, Villas and Independent Houses',
    intro:
      'The interior requirements of a property depend on its layout, dimensions and the needs of the people living there.',
    cards: [
      {
        title: 'Apartment Interiors',
        description:
          'Make practical use of available floor space through suitable furniture placement and storage planning.',
      },
      {
        title: 'Villa Interiors',
        description:
          'Coordinate the design across different rooms while considering the purpose and character of each space.',
      },
      {
        title: 'Independent House Interiors',
        description:
          "Plan individual areas according to the home's layout, family requirements and preferred design direction.",
      },
    ],
    note: 'Whether your property is a 2BHK, 3BHK or a larger home, the design should be based on its actual dimensions and requirements. Room count alone does not determine the furniture plan or project budget.',
  };

  const customComparisonSection = {
    title: 'Modular Furniture vs Custom Furniture: Which Should You Choose?',
    intro:
      'Both modular and custom furniture can work well in residential interiors. The right choice depends on your room dimensions, storage needs, preferred design and intended use.',
    headers: ['Comparison', 'Modular Furniture', 'Custom Furniture'],
    rows: [
      ['Dimensions', 'Uses available modular sizes and configurations', 'Planned around specific measurements'],
      ['Space planning', 'Suitable for compatible room layouts', 'Can be adapted to specific spaces'],
      ['Design', 'Based on available configurations', 'Planned according to individual requirements'],
      ['Storage', 'Depends on selected modules', 'Can be tailored to storage needs'],
      ['Suitability', 'Works well with suitable standard layouts', 'Useful for specific dimensions or design requirements'],
    ],
    outro: [
      'For example, modular furniture may suit a room with standard dimensions and a compatible layout. Custom furniture may be more suitable when a wardrobe needs to fit a particular wall or provide a specific storage arrangement.',
      'In some homes, a combination of modular and custom furniture may be suitable. The decision should be made after reviewing room measurements and understanding how the furniture will be used.',
    ],
  };

  const customProcessSection = {
    title: 'Custom Furniture and CNC Work',
    paragraphs: [
      'Furniture should fit the space where it will be installed. When standard dimensions or available configurations do not meet your requirements, custom furniture provides the flexibility to plan around particular measurements and uses.',
      'Mitjen Interiors provides custom furniture solutions and uses German machinery for its production work. CNC capabilities support the cutting and shaping of selected furniture components and design elements, depending on project requirements.',
    ],
    listHeading: 'Custom furniture planning can include:',
    items: [
      'Wardrobes and TV units designed around available wall dimensions.',
      'Beds planned according to room layouts and storage requirements.',
      'Furniture with dimensions suited to specific spaces.',
      'Cushion cots with iron frames and suitable cot covers.',
      'CNC-cut design elements where appropriate.',
    ],
    note: 'The important part of custom furniture is not just its appearance. Dimensions, construction details, selected materials and intended use should all be considered before production.',
  };

  const customExtraSections = [
    {
      title: 'Which Plywood Grade Is Suitable for Different Rooms?',
      intro:
        'Plywood selection depends on where the furniture will be installed and how much moisture it may encounter. A bedroom wardrobe has different requirements from a kitchen cabinet near the sink. Three commonly discussed plywood classifications are MR, BWR and BWP.',
      headers: ['Plywood grade', 'General characteristics', 'Common interior applications'],
      rows: [
        [
          'MR (Moisture Resistant)',
          'Intended for general interior use with limited moisture exposure',
          'Bedroom wardrobes, beds, study tables and living room furniture',
        ],
        [
          'BWR (Boiling Water Resistant)',
          'Offers greater water resistance than MR grade',
          'Selected kitchen cabinets and furniture exposed to occasional moisture',
        ],
        [
          'BWP (Boiling Water Proof)',
          'Designed for higher water-resistance requirements under the relevant product specification',
          'Furniture components requiring greater resistance to moisture',
        ],
      ],
      outro: [],
      checklistHeading: 'What Should You Check Before Selecting Plywood?',
      checklistItems: [
        { label: 'Room conditions', text: 'Consider whether the furniture will be installed in a dry area or near water.' },
        { label: 'Product specifications', text: "Check the manufacturer's grade, applicable standard and product details." },
        { label: 'Thickness', text: 'Choose a suitable thickness for the furniture design and intended use.' },
        { label: 'Edge protection', text: 'Exposed edges and cut surfaces should receive suitable sealing and finishing.' },
        { label: 'Installation conditions', text: 'Consider ventilation, plumbing leaks and the possibility of direct water contact.' },
      ],
      note: "MR, BWR and BWP are not interchangeable, and moisture-resistant plywood should not automatically be treated as waterproof. Marine plywood is a separate product classification. Always check the manufacturer's specifications and actual installation conditions before selecting a product.",
    },
    {
      title: '2D and 3D Home Interior Designs Before Execution',
      intro:
        'How will the furniture fit into your room? Will the proposed layout leave enough space to move around? Reviewing these details before execution can help you make more informed design decisions.',
      introParagraphs: [
        'Mitjen Interiors provides 2D and 3D design support for residential interior projects.',
      ],
      cards: [
        {
          title: '2D Interior Designs',
          description:
            'A 2D design communicates the proposed layout, room arrangement and furniture placement. It helps you understand how the available space is planned.',
        },
        {
          title: '3D Interior Designs',
          description:
            'A 3D design provides a visual representation of the proposed interiors. It helps you review the overall appearance, furniture arrangement and selected design elements before execution.',
        },
      ],
      outro: [],
      note: 'Before approving the design, check furniture dimensions, storage arrangements, movement space, finishes and any changes you want to make. Confirming these details early can reduce avoidable modifications later.',
    },
    {
      title: 'Turnkey Home Interior Execution',
      intro:
        'Design planning and project execution involve different stages. Turnkey execution brings the agreed design and execution work under a coordinated project scope.',
      checklistHeading:
        'Mitjen Interiors offers turnkey execution for residential interior projects. Depending on the agreed requirements, project planning can involve:',
      checklistItems: [
        'Finalising the interior design and furniture requirements.',
        'Confirming measurements and material selections.',
        'Planning the different stages of execution.',
        'Coordinating the agreed interior work.',
        'Reviewing completed work against the approved design and scope.',
      ],
      outro: [],
      note: 'The exact work included in a turnkey project can vary. Before starting, make sure the quotation or project agreement clearly explains the included work, exclusions, materials, payment stages and responsibilities.',
    },
    {
      title: 'How Much Does Home Interior Design Cost in Coimbatore?',
      intro:
        "The cost of home interiors in Coimbatore depends on the property's size, number of rooms, furniture requirements, material selections and complexity of the design.",
      introParagraphs: [
        'A project involving furniture for a few selected rooms will have different requirements from a complete home interior project with multiple custom furniture pieces. The execution scope and selected finishes also influence the overall budget.',
      ],
      tableHeading: 'What Factors Affect Home Interior Costs?',
      headers: ['Cost factor', 'How it affects the budget'],
      rows: [
        ['Property size', 'Influences the amount of space and work involved'],
        ['Number of rooms', 'Determines the extent of the interior requirements'],
        ['Furniture selection', 'Affects furniture quantity, design and specifications'],
        ['Materials and finishes', 'Different material choices have different costs'],
        ['Custom furniture', 'Depends on dimensions, design and construction'],
        ['Design complexity', 'Detailed design elements may require additional work'],
        ['Execution scope', 'Depends on the activities included in the project'],
      ],
      outro: [],
      checklistHeading:
        'What Information Is Needed for a Home Interior Quotation? — To discuss your requirements and prepare a relevant quotation, keep these details ready:',
      checklistItems: [
        "Your property's location in Coimbatore.",
        'The floor plan or available room measurements.',
        'The property type and number of rooms.',
        'The rooms you want to design.',
        'Your furniture and storage requirements.',
        'Your preferred interior design style.',
        'Your approximate budget, if already decided.',
      ],
      note: 'When reviewing a quotation, check the work included, material specifications, quantities where applicable, exclusions and payment terms. Compare proposals based on their actual scope rather than the final price alone.',
    },
    {
      title: 'Common Home Interior Mistakes to Avoid',
      intro:
        'Planning home interiors involves several decisions about space, furniture, materials and execution. Overlooking practical details can create problems after furniture is installed and the home is in use.',
      introParagraphs: [
        'Here are eight common mistakes to consider before finalising your interiors.',
      ],
      swippable: true,
      cards: [
        {
          title: '1. Choosing Designs Without Considering Daily Use',
          description:
            'A design should suit your everyday routine, not just look appealing. Consider how you use each room, how much storage you need and how furniture will fit into your daily activities.',
        },
        {
          title: '2. Not Measuring the Space Properly',
          description:
            'Incorrect measurements can affect furniture dimensions, wardrobe placement and kitchen cabinets. Check actual site dimensions before finalising furniture designs and production.',
        },
        {
          title: '3. Selecting Unsuitable Furniture Materials',
          description:
            'Different areas of a home have different moisture and usage conditions. Choosing materials without considering their intended application can lead to swelling, surface damage or premature deterioration.',
        },
        {
          title: '4. Ignoring Storage Requirements',
          description:
            'Insufficient storage can make even a well-designed home difficult to maintain. Consider clothing, kitchen essentials, books, appliances and everyday belongings before finalising furniture layouts.',
        },
        {
          title: '5. Overlooking Electrical Points and Lighting',
          description:
            'Sockets, switches, appliance connections and lighting positions should be considered alongside furniture placement. Planning them too late may result in inconvenient positions or additional modification work.',
        },
        {
          title: '6. Choosing Appearance Over Practicality',
          description:
            'Oversized furniture, complicated finishes and decorative features may not suit every home. Consider available space, cleaning and maintenance before approving design details.',
        },
        {
          title: '7. Not Understanding the Quotation',
          description:
            'A quotation should clearly explain the furniture, materials, quantities, included work, exclusions and payment terms. Comparing only the final price without checking these details can lead to misunderstandings.',
        },
        {
          title: '8. Making Major Changes After Execution Begins',
          description:
            'Late changes to furniture dimensions, materials or layouts can affect the project schedule and cost. Review the proposed designs carefully and confirm important decisions before production and execution begin.',
        },
      ],
      outro: [],
      note: 'How can you avoid these mistakes? Start with accurate measurements and a clear understanding of your household requirements. Review the proposed layouts, confirm furniture specifications, select suitable materials and understand the project scope before approving the work.',
    },
    {
      title: 'How Long Does a Home Interior Project Take?',
      intro:
        'The time required to complete home interiors depends on the size of the property, number of rooms, design complexity, custom furniture requirements, material availability and agreed execution scope.',
      introParagraphs: [
        'A project covering a few selected rooms may require a different schedule from a complete home interior project.',
        'The expected timeline should be discussed after the design, material selections and execution requirements have been finalised. Changes in design or material selection may also affect the planned schedule.',
      ],
      outro: [],
    },
    {
      title: 'Our Residential Interior Design Process',
      intro:
        'A clear process helps homeowners understand what happens at each stage, from the initial discussion to execution.',
      processSteps: [
        {
          step: '01',
          title: 'Understanding Your Requirements',
          description:
            'We begin by discussing your property, household requirements, preferred design direction, furniture needs and approximate budget. This helps establish the project scope.',
        },
        {
          step: '02',
          title: 'Reviewing the Space',
          description:
            'The property layout and available dimensions are reviewed to understand how each room can be planned. Site measurements are considered where required.',
        },
        {
          step: '03',
          title: 'Preparing the Interior Design',
          description:
            'The proposed layouts and design direction are developed using 2D and 3D design support. Furniture placement, storage and important design details are reviewed.',
        },
        {
          step: '04',
          title: 'Confirming Materials and Project Scope',
          description:
            'Furniture specifications, material selections and execution requirements are discussed before work begins. The agreed scope should be clearly documented.',
        },
        {
          step: '05',
          title: 'Execution and Coordination',
          description:
            'The approved work is carried out according to the agreed project scope and schedule. Any changes should be discussed and confirmed before implementation.',
        },
      ],
      outro: [],
    },
    {
      title: 'What Should You Check Before Choosing an Interior Designer?',
      intro:
        'Before selecting an interior design company, look beyond attractive design images and understand what its services actually include.',
      checklistHeading: 'Consider these important points:',
      checklistItems: [
        {
          label: 'Previous Projects',
          text: 'Look at genuine completed projects and check whether the work is relevant to your property type.',
        },
        {
          label: 'Design Planning',
          text: 'Understand how the proposed layouts address your room dimensions, storage and movement requirements.',
        },
        {
          label: 'Furniture Specifications',
          text: 'Check the materials, dimensions and details of the furniture included in the proposal.',
        },
        {
          label: 'Production Capabilities',
          text: 'Understand what machinery and production methods are used for the furniture included in your project.',
        },
        {
          label: 'Execution Scope',
          text: 'Confirm which activities are included and which are excluded.',
        },
        {
          label: 'Quotation Details',
          text: 'Review quantities, material specifications, payment terms and possible additional costs.',
        },
        {
          label: 'Project Communication',
          text: 'Understand who will coordinate the work and how design or execution changes will be handled.',
        },
      ],
      outro: [],
      note: 'Comparing these details helps you evaluate interior design proposals based on their actual scope rather than price alone.',
    },
    {
      title: 'Residential Interior Projects by Mitjen Interiors',
      intro:
        'Every home has different design requirements, layouts and preferences. Our residential interior projects showcase how furniture, space planning and design elements can come together in different living spaces.',
      introParagraphs: [
        'Explore selected residential interiors by Mitjen Interiors to see the furniture arrangements, design details and practical solutions used across different homes.',
      ],
      featuredProject: {
        title: featuredResidential.title,
        propertyType: `${featuredResidential.projectType} · ${featuredResidential.city}`,
        rooms:
          featuredResidential.gallery.map((g) => g.space).filter(Boolean).join(', ') ||
          featuredResidential.scope,
        description: featuredResidential.description,
        image: featuredResidential.coverImage,
        link: '/projects?category=Residential',
        ctaText: 'Explore Our Residential Interior Work',
      },
      outro: [],
    },
    {
      title: 'Why Consider Mitjen Interiors for Your Home?',
      intro:
        "Choosing an interior design company involves more than selecting a particular look. You should also consider its design capabilities, furniture solutions, production methods and ability to work within your property's requirements.",
      introParagraphs: [
        'Mitjen Interiors brings residential interior design, custom furniture and execution options together for homeowners in Coimbatore.',
      ],
      stacked: true,
      cards: [
        {
          title: '15+ Years of Brand Experience',
          description:
            'Mitjen Interiors brings over 15 years of brand experience in interior design work. This business experience forms part of the background behind its residential interior projects.',
        },
        {
          title: 'Experience Across 2,000+ Projects',
          description:
            'The business has experience across more than 2,000 projects, providing a background in handling different design requirements and property spaces.',
        },
        {
          title: '2D and 3D Design Support',
          description:
            'Review proposed room layouts and visual designs before moving forward with execution. This gives homeowners an opportunity to discuss furniture placement, dimensions and design details.',
        },
        {
          title: 'Custom Furniture Solutions',
          description:
            'Furniture can be planned around available dimensions, storage needs and specific design requirements rather than relying only on standard sizes.',
        },
        {
          title: 'German Machinery and CNC Capabilities',
          description:
            'German machinery supports the production work involved in selected furniture and design applications. CNC capabilities can be used for selected cutting and shaping requirements, depending on the project.',
        },
        {
          title: 'Turnkey Execution Available',
          description:
            'Discuss design and execution requirements together under a clearly agreed project scope. The included activities, materials and responsibilities should be confirmed before work begins.',
        },
      ],
      outro: [],
    },
    {
      title: 'Residential Interior Designers Serving Coimbatore',
      intro:
        'Mitjen Interiors provides residential interior design and execution services in Coimbatore for apartments, villas and independent houses.',
      introParagraphs: [
        'Whether you are planning interiors for a new home or considering improvements to selected spaces, the starting point is to understand your property, available space and everyday requirements.',
        'From initial design discussions and 2D and 3D visualisation to custom furniture and agreed execution work, the focus is on planning interiors that are comfortable and practical for everyday living.',
      ],
      outro: [],
    },
  ];

  const customBottomCta = {
    title: 'Ready to Give Your Home a New Look?',
    paragraphs: [
      'Your home should reflect your preferences, everyday needs, and the way you live. Discuss your residential interior requirements with Mitjen Interiors and explore design solutions suited to your space.',
      'Whether you are planning a complete home interior or looking to improve selected rooms, start with your floor plan, ideas and preferred design direction.',
    ],
    addressHeading: 'Visit Mitjen Interiors',
    address:
      'Abullu Naidu Floor, Mill Compound, Srinagar, Kamarajar Road, Sri Ram Nagar, Alamelu Nagar, Varadharajapuram, Coimbatore, Tamil Nadu – 641015.',
    primaryCtaText: 'Discuss Your Home Interiors',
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

export default ResidentialInteriorDesign;
