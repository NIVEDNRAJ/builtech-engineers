/**
 * ─────────────────────────────────────────────────────────────
 *  BQu Builders & Architectural Design Studio — site content
 * ─────────────────────────────────────────────────────────────
 *  All text, contact details and image references live here.
 *  Edit this file to update the website; components read from it.
 *
 *  Sources: References/Company-profile.txt, founder-and-chairman.txt,
 *  Managing-Director.txt and BQu_Brochure_CompanyProfile_.pdf.
 *
 *  Fields marked TODO are placeholders waiting for real details.
 *  Empty values are hidden on the website automatically.
 */

export const company = {
  name: 'BQu Builders & Architectural Design Studio',
  shortName: 'BQu',
  parent: 'BUIL-TECH Engineers & Architects',
  founded: 1986,
  tagline: 'Building Quality. Creating Legacies.',
  disciplines: ['Design', 'Engineering', 'Construction'],
  sectors: ['Homes', 'Commercial', 'Resorts', 'Interiors', 'Renovation'],
  brochure: {
    href: '/BQu-Company-Profile.pdf',
    label: 'Company Profile',
    size: 'PDF · 4.3 MB',
  },
};

export const contact = {
  phones: [
    { display: '+91 73060 11081', tel: '+917306011081' },
    { display: '+91 79944 10681', tel: '+917994410681' },
  ],
  whatsapp: {
    number: '917994410681', // international format, digits only
    message: 'Hello BQu, I would like to discuss a project.',
  },
  email: 'contact@bqubuilders.com',
  /** Each office links to its own Google Maps pin. */
  offices: [
    { name: 'Parambath', mapUrl: 'https://maps.app.goo.gl/uVrBzHDUMHv1aH8w6' },
    { name: 'Kodasseri', mapUrl: 'https://maps.app.goo.gl/z6pksgTAPQN5pWcbA' },
    { name: 'Kakkattil', mapUrl: 'https://maps.app.goo.gl/5t3ZT6BrPNo9RPNn9' },
  ],
  region: 'Kozhikode, Kerala',
  map: {
    lat: 11.3555041,
    lng: 75.7589642,
    label: 'BUIL-TECH Engineers & Architects, Parambath',
  },
  hours: '10:00 am – 5:00 pm',
  /**
   * Free form delivery via https://web3forms.com — enter
   * contact@bqubuilders.com there, copy the access key it emails you,
   * and paste it below. Until then the form opens the visitor's email
   * app with the enquiry pre-filled.
   */
  web3formsAccessKey: 'b36f9d86-9ade-49d3-aaf6-96d66affbd9f',
};

/** Empty links are hidden. TODO: Facebook, LinkedIn. */
export const social = [
  { network: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/bqubuilders/' },
  { network: 'facebook', label: 'Facebook', url: '' },
  { network: 'linkedin', label: 'LinkedIn', url: '' },
];

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  eyebrow: 'Design · Engineering · Construction',
  titleLead: 'From the first sketch',
  titleTail: 'to the final key.',
  intro:
    'BQu Builders & Architectural Design Studio is the new studio of BUIL-TECH Engineers & Architects, a Kozhikode practice that has been designing and building since 1986.',
  image: 'resort-elevation',
  caption: 'Lakeside resort & wellness centre, Thalakkulathur · 3D design visualisation by BQu',
};

export const stats = [
  { value: '1986', label: 'BUIL-TECH, our parent firm, founded' },
  { value: '40+', label: 'Years of design and building in Kerala' },
  { value: '3', label: 'Offices: Parambath, Kodasseri, Kakkattil' },
  { value: '1', label: 'Team from design to handover' },
];

export const about = {
  eyebrow: 'Who we are',
  title: 'A legacy of engineering, renewed as a modern design-and-build studio.',
  paragraphs: [
    'With its roots dating back to 1986, the company began its journey as BUIL-TECH Engineers & Architects, founded by Mr. Jinankumar K. M. Over the decades it has been associated with residential developments, commercial establishments, schools, colleges and resorts, building a foundation of trust, technical knowledge and construction excellence.',
    'Building on that foundation, the company has been rebranded as BQu Builders & Architectural Design Studio: a renewed vision, a modern management approach and contemporary design practice, while upholding the engineering values on which it was founded.',
    'We bring architects, engineers and site teams under one roof. One team plans your building, draws it, shows it to you in 3D, prices it clearly and builds it, so nothing is lost between the drawing board and the site.',
  ],
  images: [
    { name: 'home-residence', caption: 'Completed residence, Kozhikode' },
    { name: 'home-contemporary', caption: 'Contemporary two-storey home' },
  ],
  timeline: [
    {
      mark: '1986',
      title: 'BUIL-TECH is founded',
      text: 'Mr. Jinankumar K. M. establishes BUIL-TECH Engineers & Architects in Kozhikode.',
    },
    {
      mark: 'Four decades',
      title: 'A diverse body of work',
      text: 'Residential developments, commercial establishments, schools, colleges and resorts.',
    },
    {
      mark: 'Today',
      title: 'BQu Builders & Architectural Design Studio',
      text: 'Rebranded under Managing Director Mr. Arshith J., with modern management, technology and design.',
    },
    {
      mark: 'Ahead',
      title: 'A world-class ambition',
      text: 'To grow into a construction and architectural organisation with a strong international presence.',
    },
  ],
  commitment:
    'Successful construction is measured not merely by the completion of a project, but by the strength, reliability and lasting value of the structures it creates.',
};

export const leadership = {
  eyebrow: 'Leadership',
  title: 'Experience that founded us. Vision that drives us forward.',
  people: [
    {
      name: 'Mr. Jinankumar K. M.',
      initials: 'JK',
      role: 'Founder & Chairman',
      credential: 'Diploma in Civil Engineering · Licensed Engineer ‘B’ · Founded BUIL-TECH in 1986',
      photo: '', // TODO e.g. '/images/jinankumar-km.webp'
      bio: [
        'Holding a Diploma in Civil Engineering, he has developed extensive practical experience in building construction, civil engineering, project management and overall construction management since 1986. Throughout his career, he has been associated with diverse projects, including schools, colleges, resorts, residential developments and commercial establishments.',
        'A hands-on leader, he remains actively involved in every stage of the company’s operations. His professional philosophy is centred on quality and durability, believing that every structure should stand as a testament to sound engineering and reliable workmanship.',
      ],
      vision:
        'To take BQu beyond geographical boundaries and establish it as a prominent multinational organisation in the construction and architectural industry.',
    },
    {
      name: 'Mr. Arshith J.',
      initials: 'AJ',
      role: 'Managing Director',
      credential: 'B.Tech in Civil Engineering · Licensed Engineer ‘A’ · Led the transformation to BQu',
      photo: '', // TODO e.g. '/images/arshith-j.webp'
      bio: [
        'A B.Tech graduate in Civil Engineering, he has taken an active role in the company’s rebranding and organisational transformation. His responsibilities extend across project planning and execution, site supervision and coordination, architectural design, business development, marketing, financial administration and overall organisational management.',
        'With a comprehensive understanding of both technical and business operations, he focuses on integrating modern engineering practices, effective project management and innovative business strategies to strengthen the company’s capabilities.',
      ],
      vision:
        'To elevate BQu to world-class standards, an organisation recognised for engineering excellence, innovation, professional integrity and commitment to quality.',
    },
  ],
};

export const services = {
  eyebrow: 'What we do',
  title: 'Our services',
  intro:
    'An integrated practice for homes, commercial establishments, resorts and institutions, from the first site study to the completion certificate.',
  items: [
    {
      icon: 'PencilRuler',
      title: 'Architectural design',
      text: 'Site study, space planning and Vastu-aware floor plans, elevations and sections for homes, shops and resorts.',
    },
    {
      icon: 'Box',
      title: '3D visualisation',
      text: 'Photo-real renders and walk-around 3D models, so you see your building before a single stone is laid.',
    },
    {
      icon: 'Layers',
      title: 'Structural drawings',
      text: 'Foundation, column, beam, lintel and slab drawings to IS codes, with clear reading keys for site teams.',
    },
    {
      icon: 'HardHat',
      title: 'Construction',
      text: 'Stage-wise building from foundation to finishing, with weekly progress reports and transparent statements.',
    },
    {
      icon: 'Sofa',
      title: 'Interiors',
      text: 'Kitchens, wardrobes, false ceilings, lighting, staircases and bathrooms, designed and executed together.',
    },
    {
      icon: 'Hammer',
      title: 'Renovation & extension',
      text: 'Re-planning, structural changes, roofing, upper-floor additions and complete makeovers of existing buildings.',
    },
    {
      icon: 'Calculator',
      title: 'Estimates & BOQ',
      text: 'Detailed estimates, bills of quantities and quotations with brands and specifications spelt out item by item.',
    },
    {
      icon: 'Zap',
      title: 'Electrical & plumbing',
      text: 'Point layouts, wiring and plumbing drawings coordinated with the architecture and structure.',
    },
    {
      icon: 'FileCheck',
      title: 'Valuation & certificates',
      text: 'Building valuation and stage-completion certificates for bank loans and other purposes.',
    },
  ],
};

/**
 * Project gallery. `category` drives the filter; `status` is shown on
 * each tile. Resort images are 3D design visualisations and must stay
 * labelled as such.
 */
export const projects = {
  eyebrow: 'Our work',
  title: 'Built with care. Finished with pride.',
  note: 'Resort images are 3D design visualisations by our studio. Other photographs are of completed BUIL-TECH / BQu work.',
  categories: [
    { id: 'all', label: 'All work' },
    { id: 'homes', label: 'Homes' },
    { id: 'interiors', label: 'Interiors' },
    { id: 'resort', label: 'Resort · 3D design' },
  ],
  featured: {
    title: 'Lakeside resort & wellness centre',
    location: 'Thalakkulathur, Kozhikode',
    status: 'Design & 3D',
    image: 'resort-aerial',
    text: 'Architectural design and 3D visualisation by the BQu studio: a main block on the water, an entrance arch, overwater river huts, an infinity pool deck and a lakeside lounge.',
  },
  items: [
    { image: 'home-kerala-courtyard', title: 'Kerala-style residence with landscaped courtyard', category: 'homes', status: 'Completed' },
    { image: 'interior-living', title: 'Living room', category: 'interiors', status: 'Completed' },
    { image: 'resort-arch', title: 'Entrance arch', category: 'resort', status: '3D design' },
    { image: 'home-contemporary', title: 'Contemporary two-storey home', category: 'homes', status: 'Completed' },
    { image: 'interior-kitchen', title: 'Modular kitchen', category: 'interiors', status: 'Completed' },
    { image: 'home-kerala-evening', title: 'Traditional home, evening view', category: 'homes', status: 'Completed' },
    { image: 'resort-huts', title: 'Overwater river huts', category: 'resort', status: '3D design' },
    { image: 'interior-staircase', title: 'Glass-rail staircase', category: 'interiors', status: 'Completed' },
    { image: 'home-truss-roof', title: 'Home with truss roof extension', category: 'homes', status: 'Completed' },
    { image: 'resort-pool', title: 'Infinity pool deck', category: 'resort', status: '3D design' },
    { image: 'interior-bathroom', title: 'Bathroom', category: 'interiors', status: 'Completed' },
    { image: 'home-residence', title: 'Completed residence, Kozhikode', category: 'homes', status: 'Completed' },
    { image: 'interior-ceiling', title: 'Lit false ceiling', category: 'interiors', status: 'Completed' },
    { image: 'resort-elevation', title: 'Main block, waterfront elevation', category: 'resort', status: '3D design' },
    { image: 'site-slab', title: 'On site: slab reinforcement', category: 'homes', status: 'On site' },
    { image: 'resort-lounge', title: 'Lakeside lounge', category: 'resort', status: '3D design' },
    { image: 'resort-aerial', title: 'Main block on the water, Thalakkulathur', category: 'resort', status: '3D design' },
  ],
};

export const process = {
  eyebrow: 'How we work',
  title: 'Clear steps. No surprises.',
  steps: [
    { title: 'Meet & site visit', text: 'We listen to your needs and budget, and study the plot, soil and surroundings.' },
    { title: 'Concept plan', text: 'Floor plans that follow your brief, light, ventilation and Vastu.' },
    { title: '3D views', text: 'See the elevation and interiors in 3D and fine-tune before building.' },
    { title: 'Drawings', text: 'Working, structural, electrical and plumbing drawings for the site.' },
    { title: 'Quotation', text: 'Stage-wise scope, material brands and payment schedule in writing.' },
    { title: 'Construction', text: 'Our engineers supervise every stage, with regular progress reports.' },
    { title: 'Statements', text: 'Clear work statements showing what was spent and what was received.' },
    { title: 'Handover', text: 'Your finished building, checked and handed over with completion documents.' },
  ],
};

export const whyUs = {
  eyebrow: 'Why BQu',
  title: 'Four decades of experience, one accountable team.',
  image: { name: 'site-slab', caption: 'On site: slab reinforcement' },
  reasons: [
    { title: 'Four decades of experience', text: 'Backed by BUIL-TECH, building in Kozhikode since 1986.' },
    { title: 'Design and build, one team', text: 'The people who draw your home also build it.' },
    { title: 'See it before you build it', text: '3D renders and models at the design stage.' },
    { title: 'Honest pricing', text: 'Item-wise quotations and statements you can check line by line.' },
    { title: 'Engineered to code', text: 'Structural work to IS 456 and IS 13920 for Kerala’s seismic zone.' },
    { title: 'Close to you', text: 'Three offices across Kozhikode district, easy to reach.' },
  ],
  /**
   * Engineer licences. Licence numbers are deliberately not published.
   * The credentials panel appears automatically once entries exist.
   */
  credentials: [
    { label: 'Licensed Engineer ‘A’', value: 'Mr. Arshith J., Managing Director' },
    { label: 'Licensed Engineer ‘B’', value: 'Mr. Jinankumar K. M., Founder & Chairman' },
  ],
};

export const contactSection = {
  eyebrow: 'Let’s build together',
  title: 'Start your project with us',
  intro:
    'Tell us about your plot, your plans and your budget. We will get back to you to arrange a meeting and site visit.',
  projectTypes: [
    'New home',
    'Commercial building',
    'Resort',
    'Interiors',
    'Renovation & extension',
    'Architectural design / 3D only',
    'Estimates, valuation & certificates',
    'Other',
  ],
};
