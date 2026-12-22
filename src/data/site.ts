export const profile = {
  name: 'Boyang (Jerry) Chen',
  publicationName: 'Boyang Chen',
  introduction: "I'm a senior at UCI studying mechanical engineering and math.",
  biography: [
    [
      { text: "I've interned at " },
      { text: 'AIRI Lab', url: 'https://airilab.com/' },
      { text: ' and ' },
      { text: 'Lumitron Technologies', url: 'https://www.lumitronxrays.com/' },
      { text: ". I've also done research with " },
      { text: "Wilson Ho's group", url: 'https://www.physics.uci.edu/~wilsonho/whoghp.htm' },
      { text: ' and ' },
      {
        text: "Julian J. Rimoli's lab",
        url: 'https://scholar.google.com/citations?user=R09eONcAAAAJ&hl=en',
      },
      { text: '.' },
    ],
    [
      {
        text: 'Currently, I am designing and building an automated propeller test stand at the ',
      },
      {
        text: 'UCI Aircraft Systems Laboratory',
        url: 'https://faculty.sites.uci.edu/aircraftsyslab/',
      },
      {
        text: ' to conduct experiments on propeller noise in special configurations.',
      },
    ],
    [
      { text: 'I am a ' },
      { text: 'student pilot', url: 'pilot/' },
      { text: ' and I play ' },
      { text: 'piano', url: 'piano/' },
      { text: '.' },
    ],
  ],
  portrait: 'media/homepage_portrait.jpg',
  portraitAlt: 'Boyang (Jerry) Chen portrait',
  updated: '14 December 2026',
};

export const socialLinks = [
  { label: 'Email', url: 'mailto:boyangc4@uci.edu' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/7871jka293/' },
  { label: 'GitHub', url: 'https://github.com/JerryChenHub' },
  { label: 'Scholar', url: 'https://scholar.google.com/citations?user=MpEfS5AAAAAJ&hl=en' },
];

const nasaBlueSkiesNewsUrl = 'https://engineering.uci.edu/news/2026/june/blue_skies_award.php';

export const nasaBlueSkies = {
  title: 'NASA Blue Skies Competition',
  summary:
    'We designed AIRSHIELD to detect aircraft damage with onboard sensors and machine learning.',
  context: '2026 · National Finalist',
  image: 'media/nasa_blue_skies_team.jpg',
  imageAlt: 'The UC Irvine AIRSHIELD team at the 2026 NASA Blue Skies Competition',
  imageWidth: 400,
  imageHeight: 300,
  imageUrl: nasaBlueSkiesNewsUrl,
  projectPage: 'projects/nasa_blue_skies/',
  poster: {
    image: 'media/nasa_blue_skies_poster.webp',
    imageAlt: 'AIRSHIELD project poster for the 2026 NASA Blue Skies Competition',
    width: 2400,
    height: 1802,
  },
  links: [
    { label: 'Report', url: 'reports/2026_NASA_Blue_Skies_Competition_Technical_Report.pdf' },
    {
      label: 'UCI News',
      url: nasaBlueSkiesNewsUrl,
    },
  ],
};

export const uciLiquidRocket = {
  title: 'UCI Liquid Rocket',
  summary:
    'I supported our rocket team with flight CFD, component modeling in Siemens NX, and manufacturing work including carbon fiber layup, 3D printing, and manual assembly.',
  context: 'UC Irvine · Launch Vehicle Team',
  image: 'media/uci_liquid_rocket/full_team.webp',
  imageAlt: 'The full UCI Liquid Rocket team together at FAR',
  imageWidth: 1920,
  imageHeight: 1280,
  imageUrl: 'projects/uci_liquid_rocket/',
  projectPage: 'projects/uci_liquid_rocket/',
  links: [
    { label: 'Liquids Team Website', url: 'https://www.rocket.eng.uci.edu/liquids/' },
  ],
};

export const mae106Rover = {
  title: 'Pneumatic Rover',
  summary:
    'We built a rover powered by compressed air for MAE 106. I coordinated the team, helped with the SolidWorks design, and wrote and tuned the control code. We placed second in our competition group.',
  context: 'MAE 106 · UC Irvine',
  image: 'media/mae106_rover/rover_photo.webp',
  imageAlt: 'Our pneumatic rover with its air storage tire above the chassis',
  imageWidth: 1254,
  imageHeight: 1254,
  imageUrl: 'projects/mae106_rover/',
  projectPage: 'projects/mae106_rover/',
  links: [
    { label: 'GitHub', url: 'https://github.com/JerryChenHub/Pneumatic-Piston-Rover-Robot' },
  ],
};

export const cessna162G = {
  title: 'Cessna 162-G',
  summary:
    'I modeled the Cessna I use for flight training in SolidWorks, using photos and measurements from the real aircraft. The assembly includes a rotating propeller, opening doors, and movable flight controls.',
  context: 'SolidWorks · Course CAD project',
  image: 'media/cessna_162_g/propeller_poster.webp',
  imageInset: [184, 39, 196, 41],
  imageAlt: 'The yellow and white Cessna 162 CAD assembly shown in the propeller animation',
  imageWidth: 1920,
  imageHeight: 1080,
  imageUrl: 'projects/cessna_162_g/',
  projectPage: 'projects/cessna_162_g/',
  links: [
    { label: 'Course Final Report', url: 'reports/Cessna_162_G_Course_Final_Report.pdf' },
  ],
};

export const structuralHealthMonitoring = {
  title: 'Structural Health Monitoring Using In Flight Data',
  summary:
    'In summer 2026, we built a composite blended wing body (BWB) wing and collected data in flight. I contributed to mold design and 3D printing, carbon fiber layup, sensor and controller setup, and flight data analysis.',
  context: 'Summer 2026 · Composite wing and flight testing',
  image: 'media/structural_health_monitoring/avionics_setup.webp',
  imageAlt: 'Our composite BWB wing during avionics setup and testing',
  imageWidth: 1280,
  imageHeight: 1280,
  imageUrl: 'projects/structural_health_monitoring/',
  projectPage: 'projects/structural_health_monitoring/',
  links: [],
};

export const hovercraft = {
  title: 'RC Hovercraft',
  summary:
    'I tested an early hovercraft prototype and developed an improved design in SolidWorks, working through the layout of the fans, structure, and onboard electronics.',
  context: 'Personal project · SolidWorks and prototyping',
  image: 'media/hovercraft/improved_design.webp',
  imageAlt: 'SolidWorks rendering of the improved hovercraft with its lift fan, rear propulsion fan, and onboard electronics',
  imageWidth: 2000,
  imageHeight: 1375,
  imageUrl: 'projects/hovercraft/',
  projectPage: 'projects/hovercraft/',
  links: [],
};

export const bluetoothSpeaker = {
  title: 'Bluetooth Speaker',
  summary: 'A 3D printed Bluetooth speaker that also serves as a night light.',
  context: 'Personal project · 3D printing',
  image: 'media/bluetooth_speaker/speaker.jpg',
  imageAlt: 'A Bluetooth speaker with a glowing night light on a 3D printer',
  imageWidth: 596,
  imageHeight: 796,
  imageUrl: 'projects/bluetooth_speaker/',
  projectPage: 'projects/bluetooth_speaker/',
  links: [],
};

export const humanPoweredAirplane = {
  title: 'Human Powered Airplane',
  summary:
    'My advisor and I restarted UCI\'s human powered airplane project after years of inactivity. I lead our team of seven and work on the aircraft design, aerodynamic calculations, drivetrain, and gearbox.',
  context: 'UC Irvine · Team Lead · Ongoing',
  image: 'media/hpa/aircraft_detail.webp',
  imageAlt: 'CAD view of our human powered airplane showing the wing structure, propeller, and drivetrain',
  imageWidth: 2400,
  imageHeight: 1337,
  imageUrl: 'projects/human_powered_airplane/',
  projectPage: 'projects/human_powered_airplane/',
  links: [
    { label: 'Design Database', url: 'https://hpaxfoil.jerryc.link/Xfoil/' },
  ],
};

export const projects = [
  humanPoweredAirplane,
  nasaBlueSkies,
  uciLiquidRocket,
  cessna162G,
  mae106Rover,
  structuralHealthMonitoring,
  hovercraft,
  bluetoothSpeaker,
];
