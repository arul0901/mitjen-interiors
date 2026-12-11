import React from 'react';
import { SERVICES_DATA } from '../data/servicesData';
import { ServicePageTemplate } from '../components/ServicePageTemplate';

export const CorporateInteriorDesign: React.FC = () => {
  const baseData = SERVICES_DATA['corporate-interior-design'];
  const data = {
    ...baseData,
    seo: {
      ...baseData.seo,
      h1: 'Corporate Interior Designers in Coimbatore',
    },
    hero: {
      ...baseData.hero,
      headline: 'Corporate Interior Designers in Coimbatore',
      supportingText:
        'Workspaces Designed for Better Thinking, Collaboration and Business Growth',
      primaryCtaText: 'Discuss Your Corporate Interior Requirements',
      secondaryCtaText: 'Request a Consultation',
    },
    overview: {
      ...baseData.overview,
      title: 'Workspaces Designed for Better Thinking, Collaboration and Business Growth',
      leadParagraph:
        'A corporate office should be more than a place where employees come to work. It should provide an organised environment for everyday activities, support communication between teams and reflect the professional identity of the business.',
      bodyParagraphs: [
        'At Mitjen Interiors, corporate interior design focuses on creating workplaces that balance functionality, visual appeal and the requirements of modern businesses. With 15+ years of brand experience and experience across 2,000+ projects, the company works under the direction of V. Saravana Kumar, Owner of Mitjen Interiors.',
        'Based in Coimbatore, Mitjen Interiors provides corporate interior design solutions supported by space planning, 2D and 3D visualisation, custom design capabilities and turnkey execution options.',
        'Whether you are setting up a new office, relocating your business or redesigning an existing workplace, the design process begins with understanding your organisation, available space and workplace requirements.',
      ],
    },
    faqsSection: {
      ...baseData.faqsSection,
      faqs: [
        {
          question: 'What areas should a corporate office interior include?',
          answer:
            "A corporate office may include a reception area, employee workspaces, management cabins, meeting rooms, discussion areas and shared facilities. The final arrangement depends on the organisation's size and working requirements.",
        },
        {
          question: 'How do I plan an office interior layout?',
          answer:
            'Start by understanding employee numbers, department requirements and daily activities. Then allocate space for workstations, meeting rooms, shared facilities and movement paths before reviewing the proposed layout.',
        },
        {
          question: "Can office interiors reflect a company's brand identity?",
          answer:
            'Yes. Brand colours, selected visual elements, finishes and the overall interior style can be considered when developing the office design. These elements should create a consistent appearance across the workplace.',
        },
        {
          question: 'Can an existing office be redesigned?',
          answer:
            "Yes. An existing office can be reviewed to understand its current layout, functional limitations and design requirements. The proposed changes should be based on the available space and the organisation's needs.",
        },
        {
          question: 'What should I check before approving an office interior quotation?',
          answer:
            'Review the design scope, material specifications, included work, exclusions, payment terms and expected schedule. Confirm that the quotation reflects the requirements discussed for your office.',
        },
      ],
    },
  };

  const customSpacesSection = {
    title: 'What Areas Should a Corporate Office Interior Include?',
    paragraphs: [
      'A corporate office brings together different activities, from individual work and team discussions to client meetings and management operations. Each area should have a clear purpose and connect naturally with the rest of the workplace.',
      "The exact requirements depend on the company's size, working style and available floor area.",
    ],
    cards: [
      {
        title: 'Reception and Waiting Area',
        paragraphs: [
          "The reception area is often the first space visitors experience when entering an office. Its design should communicate the company's professional identity while providing a comfortable place for visitors to wait.",
          'The layout, reception desk, seating, lighting and visual elements should create a coordinated entrance experience.',
        ],
      },
      {
        title: 'Employee Work Areas',
        paragraphs: [
          'Employee workspaces should provide suitable arrangements for daily tasks and communication. Seating positions, department requirements, movement space and access to shared facilities should be considered during planning.',
          'The layout should support the way employees work rather than simply fitting the maximum number of workstations into the available area.',
        ],
      },
      {
        title: 'Management Cabins',
        paragraphs: [
          'Management areas may require a different arrangement from general employee workspaces. Privacy, meeting requirements, accessibility and the nature of daily activities should guide the design.',
        ],
      },
      {
        title: 'Meeting and Conference Rooms',
        paragraphs: [
          'Meeting rooms need suitable space for discussions, presentations and team interactions. Seating arrangements, screen visibility, lighting and movement space should be considered together.',
        ],
      },
      {
        title: 'Discussion and Collaboration Areas',
        paragraphs: [
          'Some workplaces require separate areas for informal discussions and team collaboration. These spaces should be positioned so that employees can use them conveniently without disrupting other work areas.',
        ],
      },
      {
        title: 'Pantry and Break Areas',
        paragraphs: [
          'Where included in the office plan, pantry and break areas should be arranged with suitable circulation, convenient access and practical maintenance requirements.',
        ],
      },
    ],
    note: "The final arrangement should reflect the organisation's actual activities and the space available.",
  };

  const customSupportSection = {
    title: 'How to Plan an Office Layout for Better Workplace Functionality',
    intro:
      'An effective office layout should make everyday work easier. Employees need convenient access to their work areas, meeting spaces and shared facilities without unnecessary movement or interruptions.',
    subHeading: 'Here are six important considerations when planning a corporate office layout:',
    cards: [
      {
        title: 'Understand Department Requirements',
        description:
          'Identify the number of employees, teams and activities that need to be accommodated.',
      },
      {
        title: 'Allocate Functional Areas',
        description:
          'Decide how much space is required for workstations, management areas, meeting rooms and shared facilities.',
      },
      {
        title: 'Plan Employee Movement',
        description:
          'Keep circulation paths clear and consider how different departments connect.',
      },
      {
        title: 'Balance Open and Private Spaces',
        description:
          'Consider which activities require collaboration and which need greater privacy.',
      },
      {
        title: 'Consider Future Requirements',
        description:
          'Where possible, allow flexibility for changes in team size or workplace arrangements.',
      },
      {
        title: 'Review the Proposed Layout',
        description:
          'Examine the floor plan and 3D visualisation before confirming the design.',
      },
    ],
    note: "A layout that suits one organisation may not work for another. The planning should reflect the company's working style, employee requirements and available floor area.",
  };

  const customComparisonSection = {
    title: 'Corporate Office Interiors That Reflect Your Brand Identity',
    intro:
      'An office interior communicates something about the organisation before a visitor has even met its team. The entrance, colours, finishes and overall arrangement contribute to the impression the workplace creates.',
    introParagraphs: [
      "Corporate interior design should bring the company's identity into its physical environment without making the office feel overly decorative.",
    ],
    cards: [
      {
        title: 'Brand Colours and Visual Consistency',
        description:
          "Colours can be incorporated into selected interior elements to create a consistent visual direction. Their use should complement the company's identity and the overall workplace design.",
      },
      {
        title: 'Reception and Visitor Experience',
        description:
          "The entrance and reception area should create a clear connection between the organisation's identity and the office environment. Layout, visual elements and finishes contribute to this experience.",
      },
      {
        title: 'Interior Style and Finishes',
        description:
          'Wall treatments, flooring, ceiling details and selected design elements influence the character of the workplace. They should work together to create a coordinated professional environment.',
      },
      {
        title: 'Company Identity Elements',
        description:
          'Where required, company name displays, logos and selected visual features can be considered as part of the interior concept, subject to the project requirements.',
      },
    ],
    outro: [],
    note: 'The aim is to create an office that feels connected to the organisation rather than a collection of unrelated design choices.',
  };

  const customProcessSection = {
    title: 'How Should You Design a Corporate Reception and Waiting Area?',
    paragraphs: [
      'A reception area is an important part of the visitor experience. It should make the entrance easy to understand, provide a suitable waiting arrangement and reflect the professional character of the organisation.',
    ],
    listHeading: 'Consider these points when planning the space:',
    items: [
      { label: 'Entrance Visibility', text: 'Make the reception area easy for visitors to identify.' },
      { label: 'Reception Desk Placement', text: 'Position the desk according to the entrance, available space and visitor movement.' },
      { label: 'Waiting Arrangements', text: 'Provide suitable seating without obstructing pathways.' },
      { label: 'Brand Presentation', text: 'Consider appropriate colours and visual elements that reflect the company.' },
      { label: 'Lighting', text: 'Ensure the reception and waiting areas have suitable illumination.' },
      { label: 'Connection to Other Areas', text: 'Consider how visitors will move from reception to meeting rooms or other designated areas.' },
    ],
    note: 'The reception design should be proportionate to the office and the number of visitors it normally accommodates.',
  };

  const customExtraSections = [
    {
      title: 'Office Lighting, Colours and Interior Finishes',
      intro:
        'Lighting and finishes influence how an office looks and how comfortably different areas can be used. Their selection should consider the purpose of each space, available natural light and the overall design direction.',
      cards: [
        {
          title: 'General Office Lighting',
          description:
            'General lighting provides illumination across the workplace. Its arrangement should consider the room dimensions, ceiling design and activities carried out in the area.',
        },
        {
          title: 'Task Lighting',
          description:
            'Some work areas may require focused lighting for specific activities. The placement should be considered alongside workstation arrangements and the intended use.',
        },
        {
          title: 'Natural Lighting',
          description:
            'Windows and available daylight should be considered during space planning. The design should account for how natural light enters the office and affects different work areas.',
        },
        {
          title: 'Colour Selection',
          description:
            'Colours influence the visual character of an office. A coordinated palette can help maintain consistency across reception areas, workspaces and meeting rooms.',
        },
        {
          title: 'Wall, Floor and Ceiling Finishes',
          description:
            'Finishes should be selected according to appearance, intended use, cleaning requirements and maintenance. Different areas may require different specifications.',
        },
      ],
      outro: [],
      note: 'Lighting, colours and finishes should be considered as part of the overall interior concept rather than selected independently at the final stage.',
    },
    {
      title: 'How to Make Better Use of Available Office Space',
      intro:
        'Office space needs to accommodate employees, business activities and shared facilities. Making effective use of the available area requires more than arranging workstations close together.',
      checklistHeading: 'Consider the following approaches:',
      checklistItems: [
        { label: 'Review Underused Areas', text: 'Identify spaces that are not serving a clear purpose and consider whether they can support another workplace requirement.' },
        { label: 'Plan Department Locations', text: 'Arrange teams according to their working relationships and everyday interactions.' },
        { label: 'Provide Suitable Circulation', text: 'Maintain convenient pathways between work areas, meeting rooms and shared facilities.' },
        { label: 'Balance Shared and Private Areas', text: 'Consider the different requirements of collaborative work and activities that need fewer interruptions.' },
        { label: 'Use the Available Height and Layout', text: 'Where suitable, consider vertical design elements and storage arrangements without making the office feel crowded.' },
        { label: 'Allow for Workplace Changes', text: 'Consider whether the proposed layout can accommodate future adjustments.' },
      ],
      outro: [],
      note: 'The objective is to make the available floor area work for the organisation without compromising comfort, accessibility or functionality.',
    },
    {
      title: '2D and 3D Corporate Office Designs Before Execution',
      intro:
        'Before an office interior moves into execution, business owners should be able to understand how the proposed space will be arranged and how the different areas will look together.',
      introParagraphs: [
        'Mitjen Interiors provides 2D and 3D design support for corporate interior projects.',
      ],
      cards: [
        {
          title: '2D Office Interior Design',
          description:
            'A 2D design presents the proposed floor layout and arrangement of functional areas. It helps review workspaces, meeting rooms, reception areas and movement paths within the available floor area.',
        },
        {
          title: '3D Office Interior Design',
          description:
            'A 3D design provides a visual representation of the proposed office interior. It helps review colours, finishes, lighting concepts and the overall appearance of the workplace.',
        },
      ],
      outro: [],
      note: 'Before approving the design, review the functional arrangements, circulation space, meeting areas, selected finishes and visual consistency. Discuss any necessary changes before execution begins.',
    },
    {
      title: 'Materials and Finishes for Corporate Office Interiors',
      intro:
        'Material selection influences the appearance, maintenance and everyday use of a workplace. The suitable options depend on where the materials will be installed and how frequently the area will be used.',
      headers: ['Material or Finish', 'Possible Application', 'What to Consider'],
      rows: [
        ['Laminates', 'Selected interior surfaces and furniture', 'Finish, cleaning and expected wear'],
        ['MR Plywood', 'Selected furniture in relatively dry areas', 'Product specifications and intended use'],
        ['BWR Plywood', 'Selected furniture exposed to occasional moisture', "Manufacturer's water-resistance specifications"],
        ['BWP Plywood', 'Components requiring greater moisture resistance', 'Product specifications and installation conditions'],
        ['Glass', 'Selected partitions and design applications', 'Privacy, safety and maintenance requirements'],
        ['Decorative Wall Finishes', 'Reception and selected office areas', 'Appearance, durability and upkeep'],
        ['Flooring Materials', 'Different office zones', 'Foot traffic, cleaning and maintenance'],
      ],
      outro: [],
      checklistHeading: 'What Should You Check Before Selecting Materials?',
      checklistItems: [
        { label: 'Area of Application', text: 'Consider whether the material is intended for flooring, walls, partitions or furniture.' },
        { label: 'Daily Usage', text: 'Review the expected level of foot traffic and regular contact.' },
        { label: 'Maintenance', text: 'Consider how frequently the material needs cleaning and upkeep.' },
        { label: 'Appearance', text: 'Select colours and textures that complement the overall office design.' },
        { label: 'Product Specifications', text: "Check the manufacturer's details and suitability for the intended application." },
      ],
      note: 'Material selection should be based on actual workplace conditions. For example, plywood grades have different moisture-resistance characteristics and should not be treated as interchangeable.',
    },
    {
      title: 'Turnkey Corporate Interior Execution',
      intro:
        'Planning an office interior involves design decisions, material selection and execution requirements. Turnkey execution brings the agreed activities together within a defined project scope.',
      introParagraphs: [
        'Mitjen Interiors offers turnkey execution options for corporate interior projects.',
      ],
      checklistHeading: 'Depending on the agreed requirements, the project may involve:',
      checklistItems: [
        'Finalising the office design concept and layout.',
        'Reviewing the approved 2D and 3D designs.',
        'Confirming materials, finishes and specifications.',
        'Planning the agreed production and execution activities.',
        'Coordinating the work included in the project.',
        'Reviewing completed work against the approved design and scope.',
      ],
      outro: [],
      note: 'The activities included in a turnkey project can vary. Before starting, confirm the quotation or agreement, including the work covered, exclusions, materials, payment stages and responsibilities.',
    },
    {
      title: 'How Much Does Corporate Office Interior Design Cost in Coimbatore?',
      intro:
        'The cost of corporate office interior design in Coimbatore depends on the office size, number of functional areas, design complexity, materials and execution requirements.',
      introParagraphs: [
        'An office requiring a straightforward layout and basic interior design will have different requirements from a larger workplace with multiple departments, meeting rooms and customised design elements.',
      ],
      tableHeading: 'What Factors Affect Corporate Office Interior Costs?',
      headers: ['Cost Factor', 'How It Affects the Budget'],
      rows: [
        ['Office Floor Area', 'Influences the amount of space and work involved'],
        ['Number of Functional Areas', 'Determines the extent of the design requirements'],
        ['Design Complexity', 'Detailed concepts and customised elements may require additional work'],
        ['Materials and Finishes', 'Different specifications and finishes have different costs'],
        ['Lighting Requirements', 'Depends on the planned lighting arrangement and selected fixtures'],
        ['Custom Design Elements', 'Depends on dimensions, detailing and production requirements'],
        ['Design Requirements', 'Depends on the agreed 2D and 3D design scope'],
        ['Execution Scope', 'Depends on the activities included in the project'],
      ],
      outro: [],
      checklistHeading:
        'What Information Is Needed for a Corporate Interior Quotation? — Keep these details ready before discussing your project:',
      checklistItems: [
        'Your office location in Coimbatore.',
        'Floor plan or available site measurements.',
        'Approximate number of employees.',
        'Department and functional area requirements.',
        'Meeting room and management area requirements.',
        'Preferred design style or reference images.',
        'Approximate budget, if available.',
        'Expected project timeline.',
      ],
      note: 'When reviewing a quotation, check the design scope, material specifications, quantities, included work, exclusions and payment terms. Compare proposals based on the actual work involved rather than the final price alone.',
    },
    {
      title: 'Common Corporate Office Interior Design Mistakes to Avoid',
      intro:
        'An office interior should support the way employees work and how the organisation operates. Overlooking important details during planning can create inconvenience once the workplace is in use.',
      introParagraphs: [
        'Here are eight common mistakes to consider.',
      ],
      swippable: true,
      cards: [
        {
          title: '1. Planning Without Understanding Employee Requirements',
          description:
            'Different teams may have different workplace needs. Designing the office without understanding their activities can result in unsuitable arrangements.',
        },
        {
          title: '2. Poor Workstation Planning',
          description:
            'Arranging too many workstations within a limited area can affect movement and everyday comfort. Consider employee numbers, workstation dimensions and circulation requirements.',
        },
        {
          title: '3. Insufficient Meeting and Discussion Areas',
          description:
            'An office may need different spaces for formal meetings, team discussions and individual work. Consider these requirements before finalising the floor plan.',
        },
        {
          title: '4. Ignoring Privacy and Noise',
          description:
            'Open office arrangements may not suit every activity. Consider which areas require greater privacy and how noise may affect nearby workspaces.',
        },
        {
          title: '5. Overlooking Lighting Requirements',
          description:
            'Insufficient or poorly planned lighting can make some work areas inconvenient to use. Consider natural light, general illumination and task lighting during the design stage.',
        },
        {
          title: '6. Poor Reception and Visitor Planning',
          description:
            'The entrance should be easy to understand, and visitors should be able to reach their intended areas without confusion. Consider reception placement and movement paths.',
        },
        {
          title: '7. Selecting Materials Without Considering Maintenance',
          description:
            'Materials should suit their intended applications and expected usage. Review cleaning requirements, durability specifications and installation conditions before selection.',
        },
        {
          title: '8. Making Major Changes After Execution Begins',
          description:
            'Late changes to layouts, materials or design details can affect the project schedule and cost. Review the proposed designs and confirm important decisions before execution.',
        },
      ],
      outro: [],
      note: 'How can you avoid these mistakes? Start with a clear understanding of employee and business requirements. Review the office layout, functional areas, lighting and materials before confirming the project scope.',
    },
    {
      title: 'How Long Does a Corporate Interior Project Take?',
      intro:
        'The time required to complete a corporate interior project depends on the office size, design complexity, number of functional areas, material availability and agreed execution scope.',
      introParagraphs: [
        'A smaller office may require a different schedule from a larger workplace involving multiple departments, meeting rooms and customised design elements.',
        'The expected timeline should be discussed after reviewing the property, finalising the design and confirming the execution requirements. Changes to the approved design or material selection may also affect the planned schedule.',
      ],
      outro: [],
    },
    {
      title: 'Our Corporate Interior Design Process',
      intro:
        'A clear process helps businesses understand how their office interior project moves from the initial discussion to execution.',
      processSteps: [
        {
          step: '01',
          title: 'Understanding Your Workplace Requirements',
          description:
            'We begin by discussing your organisation, office space, employee requirements, functional areas, preferred design direction and approximate budget. This helps establish the project objectives.',
        },
        {
          step: '02',
          title: 'Reviewing the Office Space',
          description:
            'The available floor area, site dimensions, entrances and existing conditions are reviewed to understand how the workplace can be planned.',
        },
        {
          step: '03',
          title: 'Developing the Design Concept',
          description:
            "The proposed layout and visual direction are developed around the organisation's requirements. Work areas, meeting spaces, visitor arrangements and interior design elements are considered.",
        },
        {
          step: '04',
          title: 'Preparing 2D and 3D Designs',
          description:
            'The proposed arrangement is presented through 2D and 3D design support. This allows you to review the layout and visual appearance before execution.',
        },
        {
          step: '05',
          title: 'Confirming Materials and Project Scope',
          description:
            'Materials, finishes, design specifications and execution requirements are discussed. The agreed work and responsibilities should be documented before starting.',
        },
        {
          step: '06',
          title: 'Execution and Coordination',
          description:
            'The approved work is carried out according to the agreed project scope and schedule. Any changes should be discussed and confirmed before implementation.',
        },
      ],
      outro: [],
    },
    {
      title: 'What Should You Check Before Choosing a Corporate Interior Designer?',
      intro:
        'Choosing a corporate interior designer involves more than comparing attractive office photographs or quotations. You should understand how the company approaches workplace planning and whether its capabilities match your requirements.',
      checklistHeading: 'Consider these points before making a decision:',
      checklistItems: [
        { label: 'Relevant Projects', text: 'Review genuine completed corporate projects and check whether the work is relevant to your office requirements.' },
        { label: 'Workplace Planning', text: 'Understand how the proposed layout accommodates employees, departments and shared areas.' },
        { label: 'Functional Design', text: 'Check how meeting rooms, reception areas and workspaces are considered in the design.' },
        { label: 'Design Visualisation', text: 'Understand how 2D and 3D designs help you review the proposed office before execution.' },
        { label: 'Material Specifications', text: 'Check the materials and finishes included in the proposal.' },
        { label: 'Production Capabilities', text: 'Understand the machinery and methods used for the agreed custom design elements.' },
        { label: 'Execution Scope', text: 'Confirm which activities are included and which are excluded.' },
        { label: 'Quotation Details', text: 'Review quantities, specifications, payment terms and possible additional costs.' },
        { label: 'Project Communication', text: 'Understand who will coordinate the work and how design or execution changes will be handled.' },
      ],
      outro: [],
      note: 'These checks help you compare proposals based on their actual suitability for your organisation.',
    },
    {
      title: 'Why Businesses Choose Mitjen Interiors for Their Workspaces',
      intro:
        "Every corporate office has its own working style, employee requirements and spatial challenges. The interior design should reflect the organisation's needs and the way its workplace functions.",
      introParagraphs: [
        'Explore selected corporate interior projects by Mitjen Interiors to understand the design approach, space planning and interior details used across different office environments.',
      ],
      featuredProject: {
        title: 'Corporate Office & Executive Workspace',
        propertyType: 'Corporate Office · Coimbatore',
        rooms:
          'Reception & Waiting Area, Employee Workstations, Management Cabins, Conference Room, Collaboration Area & Pantry',
        description:
          'Designed in Coimbatore to unite a welcoming reception area, organised employee workstations, acoustically balanced meeting and conference rooms, management cabins, and custom office joinery with coordinated lighting and finishes.',
        image: '/images/Corporate/Corporate1.jpeg',
        link: '/projects',
        ctaText: 'Explore Our Corporate Interior Work',
      },
      outro: [],
    },
    {
      title: 'Why Consider Mitjen Interiors for Corporate Interior Design?',
      intro:
        "Choosing an interior design company means finding a team that can understand your workplace requirements and develop a design around the organisation's needs.",
      introParagraphs: [
        'Mitjen Interiors brings design planning, visualisation, custom design capabilities and execution options together for corporate interior projects in Coimbatore.',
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
            'Proposed layouts and visual designs help businesses review the planned office arrangement and discuss important changes before execution.',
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
      title: 'Corporate Interior Designers Serving Coimbatore',
      intro:
        'Mitjen Interiors provides corporate interior design and execution options in Coimbatore for businesses planning new workplaces or improving existing office spaces.',
      introParagraphs: [
        'Whether you are setting up a new office, relocating your organisation or redesigning an existing workplace, the starting point is to understand your employees, business activities and available space.',
        "From initial property discussions and design development to 2D and 3D visualisation and agreed execution work, the focus is on developing a workplace suited to the organisation's requirements.",
      ],
      outro: [],
    },
  ];

  const customBottomCta = {
    title: "Let's Create a Workplace That Reflects Your Business",
    paragraphs: [
      'Your office should represent your organisation while supporting the people and activities that keep it running. Discuss your corporate interior requirements with Mitjen Interiors and explore a design direction based on your workplace, business activities and preferred style.',
      'Before the consultation, keep your floor plan or site measurements, employee requirements and design references ready. These details can help establish a clear starting point for your project.',
    ],
    addressHeading: 'Visit Mitjen Interiors',
    address:
      'Abullu Naidu Floor, Mill Compound, Srinagar, Kamarajar Road, Sri Ram Nagar, Alamelu Nagar, Varadharajapuram, Coimbatore, Tamil Nadu – 641015.',
    primaryCtaText: 'Discuss Your Corporate Interiors',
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

export default CorporateInteriorDesign;
