export type ProjectStatus =
  | 'COMPLETED'
  | 'IN PROGRESS'
  | 'PROTOTYPE'
  | 'CONCEPT'
  | 'CURRENTLY BUILDING';

export type ProjectMediaItem =
  | {
      type: 'image';
      src: string;
      alt: string;
      caption?: string;
      width: number;
      height: number;
    }
  | {
      type: 'video';
      /** Source for full playback (an optimized derivative where one exists). */
      src: string;
      alt: string;
      caption?: string;
      poster?: string;
      /** Short, lightweight clip for homepage previews. Falls back to `src`. */
      previewSrc?: string;
      width?: number;
      height?: number;
    };

/** Controls homepage emphasis: `flagship` gets a full card; the rest go to the Side Quests grid. */
export type ProjectTier = 'flagship' | 'hardware' | 'software';

export type Project = {
  slug: string;
  tier: ProjectTier;
  title: string;
  shortTitle: string;
  category: string;
  status: ProjectStatus;
  statusNote: string;
  summary: string;
  /** Homepage card copy: at most two lines, written only from the verified text below. */
  teaser: string;
  /** Up to three short spec chips for the homepage card. */
  chips: string[];
  description: string;
  role?: string;
  technologies: string[];
  highlights: string[];
  github?: string;
  externalLinks?: Array<{ label: string; href: string }>;
  sections?: string[];
  nextSteps?: string[];
  /** Optional case-study content. Sections render only when provided. */
  process?: string[];
  challenges?: string[];
  learnings?: string[];
  achievement?: {
    label: string;
    detail: string;
  };
  gallerySection?: {
    eyebrow: string;
    title: string;
  };
  heroMedia?: ProjectMediaItem;
  /** Optional 3D model shown as the page hero in place of heroMedia (heroMedia stays as the thumbnail elsewhere). */
  heroModel?: { src: string; topNode?: string; label: string; caption: string };
  galleryImages?: ProjectMediaItem[];
  showcaseMedia?: ProjectMediaItem[];
  /** Optional PDF documents embedded (viewable inline) on the project page. */
  documents?: Array<{
    title: string;
    description?: string;
    src: string;
    pages?: number;
  }>;
  /** Optional source-code excerpts shown on the project page. */
  codeSnippets?: Array<{
    title: string;
    filename: string;
    language: string;
    code: string;
  }>;
};

export type Experience = {
  title: string;
  organization: string;
  location?: string;
  dates?: string;
  isCurrent?: boolean;
  /** One-line version shown in the collapsed timeline row. */
  summary?: string;
  details?: string[];
  socialLink?: ContactLink;
  images?: Array<{
    src: string;
    alt: string;
    caption?: string;
    /** Short label for iteration sequences, e.g. "PCB V1". */
    label?: string;
    width: number;
    height: number;
  }>;
  videos?: Array<{
    src: string;
    alt: string;
    caption?: string;
    poster?: string;
  }>;
};

export type Education = {
  institution: string;
  degree: string;
  expectedGraduation?: string;
  dates?: string;
  /** One-line version shown in the collapsed row. */
  summary?: string;
  details?: string[];
};

export type Award = {
  name: string;
  detail: string;
  year?: string;
  /** Headline figure and its context, e.g. "#373" / "of 6,000 nationally". */
  figure?: string;
  context?: string;
};

export type ContactLink = {
  label: string;
  href: string;
};

export type SecondaryWork = {
  title: string;
  /** One-line version for the Side Quests grid. */
  teaser?: string;
  details: string[];
  image?: { src: string; alt: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    slug: 'quadruped-leg-kinematics',
    tier: 'flagship',
    title: 'Quadruped Leg Kinematics',
    shortTitle: 'Quadruped',
    teaser:
      'Four 3-DOF legs, a Python kinematics framework, and a MuJoCo twin that walks, turns and jumps. Hardware locomotion is in progress.',
    chips: ['4 × 3-DOF legs', 'FK + IK in Python', 'MuJoCo: ~7.6 cm jump'],
    category: 'Robotics / Kinematics',
    status: 'IN PROGRESS',
    statusNote:
      'Kinematics framework developed / physical platform assembled / walking, turning and jumping in MuJoCo simulation / hardware locomotion in progress.',
    summary:
      'I assembled an open-source quadruped platform with four 3-DOF legs, developed an object-oriented Python kinematics framework, and built a physics simulation of the robot from its own 3D-printed part files that walks, turns, and jumps in MuJoCo.',
    description:
      'I assembled an open-source quadruped platform with four 3-DOF legs. Each leg consists of a Coxa, Femur, and Tibia. I developed a Python object-oriented framework for forward kinematics, inverse kinematics, servo control, joint-angle based control, end-effector coordinate based control, and workspace visualization. I then built a MuJoCo physics simulation of the robot directly from its STL print files: joint pivots were located from the servo-mount and bearing holes in the meshes, the model was validated against my NumPy forward kinematics, and the simulated robot walks with a statically stable crawl gait, turns in place by driving its left and right legs in opposite directions, and, carrying its battery and electronics (390 g in all), jumps about 7.6 cm using the same servo torque limits. The physical quadruped is assembled but is not currently walking, and hardware issues are still being worked through.',
    role: 'Independent builder and developer',
    technologies: ['Python', 'NumPy', 'MuJoCo', 'Matplotlib', 'Robotics', 'Kinematics', 'Servo Control'],
    highlights: [
      '4 x 3-DOF leg design',
      'Forward and inverse kinematics framework',
      'Joint-angle and end-effector coordinate control',
      'Workspace visualization',
      'MuJoCo simulation built from the printed STL parts, validated against the FK model',
      'Statically stable crawl gait walking in simulation',
      'In-place turning at about 14°/s with tank-steer leg control',
      'Crouch-and-thrust jump at the full 390 g: about 7.6 cm of liftoff',
    ],
    github: 'https://github.com/mmalpani-star/Quadruped-leg-kinematics',
    externalLinks: [{ label: '3D FK derivation (PDF)', href: '/documents/quadruped-3d-fk-derivation.pdf' }],
    documents: [
      {
        title: 'Hand derivation of the 3D forward kinematics',
        description:
          'Five handwritten pages, from the coordinate frames to the closed-form foot position R_y(θc)·R_z(θf)·R_z(θt). The final formula matches numpyfk3d.py exactly.',
        src: '/documents/quadruped-3d-fk-derivation.pdf',
        pages: 5,
      },
    ],
    sections: ['Overview', 'Implementation', 'Simulation', 'Current Status'],
    nextSteps: [
      'Resolve hardware issues',
      'Transfer the simulated gaits to the physical robot',
      'Continue locomotion development',
    ],
    codeSnippets: [
      {
        title: '3D forward kinematics for one 3-DOF leg',
        filename: 'numpyfk3d.py',
        language: 'python',
        code: `import numpy as np

class Leg:
    def __init__(self, lc, lf, lt):
        self.lc = lc
        self.lf = lf
        self.lt = lt

    # Coxa endpoint in global coordinates
    def coxa(self, theta_c):
        return np.array([
            self.lc * np.cos(np.radians(theta_c)),
            0,
            -self.lc * np.sin(np.radians(theta_c))
        ])

    # Knee position in global coordinates
    def femur(self, theta_c, theta_f):

        hip_position = self.coxa(theta_c)

        theta_c_rad = np.radians(theta_c)
        theta_f_rad = np.radians(theta_f)

        femur_rel_coxa = np.array([
            [np.cos(theta_c_rad), 0, np.sin(theta_c_rad)],
            [0, 1, 0],
            [-np.sin(theta_c_rad), 0, np.cos(theta_c_rad)]
        ])

        femur_local = np.array([
            self.lf * np.cos(theta_f_rad),
            self.lf * np.sin(theta_f_rad),
            0
        ])

        knee_position = hip_position + femur_rel_coxa @ femur_local

        return knee_position

    # Foot position in global coordinates
    def tibia(self, theta_c, theta_f, theta_t):

        knee_position = self.femur(theta_c, theta_f)

        theta_c_rad = np.radians(theta_c)
        theta_f_rad = np.radians(theta_f)
        theta_t_rad = np.radians(theta_t)

        femur_rel_coxa = np.array([
            [np.cos(theta_c_rad), 0, np.sin(theta_c_rad)],
            [0, 1, 0],
            [-np.sin(theta_c_rad), 0, np.cos(theta_c_rad)]
        ])

        femur_rotation = np.array([
            [np.cos(theta_f_rad), -np.sin(theta_f_rad), 0],
            [np.sin(theta_f_rad), np.cos(theta_f_rad), 0],
            [0, 0, 1]
        ])

        tibia_rel_femur = np.array([
            [np.cos(theta_t_rad), -np.sin(theta_t_rad), 0],
            [np.sin(theta_t_rad), np.cos(theta_t_rad), 0],
            [0, 0, 1]
        ])

        tibia_local = np.array([self.lt, 0, 0])

        foot_position = (
            knee_position
            + femur_rel_coxa @ femur_rotation
            @ tibia_rel_femur @ tibia_local
        )

        return foot_position


# Testing
if __name__ == "__main__":

    leg = Leg(3, 5.6, 8)

    print("Test 1:", leg.tibia(0, 0, 0))
    print("Test 2:", leg.tibia(0, 90, 0))
    print("Test 3:", leg.tibia(0, 30, 40))
    `,
      },
    ],
    heroMedia: {
      type: 'image',
      src: '/images/projects/quadruped/quadruped_full_build.jpeg',
      alt: 'Fully assembled quadruped platform',
      caption: 'The assembled four-leg platform',
      width: 1200,
      height: 1600,
    },
    galleryImages: [
      {
        type: 'image',
        src: '/images/projects/quadruped/leg_closeup.jpeg',
        alt: 'Close-up of a quadruped leg',
        caption: 'Coxa, femur, and tibia leg assembly',
        width: 1600,
        height: 1200,
      },
      {
        type: 'video',
        src: '/videos/projects/quadruped/quadruped-walking.mp4',
        poster: '/images/projects/quadruped/quadruped-walking-poster.jpg',
        alt: 'Simulated quadruped walking with a crawl gait in MuJoCo',
        caption: 'Walking: statically stable crawl gait in MuJoCo',
        width: 1280,
        height: 808,
      },
      {
        type: 'video',
        src: '/videos/projects/quadruped/quadruped-turning.mp4',
        poster: '/images/projects/quadruped/quadruped-turning-poster.jpg',
        alt: 'Simulated quadruped turning in place in MuJoCo',
        caption: 'Turning: left and right legs step in opposite directions',
        width: 1280,
        height: 808,
      },
      {
        type: 'video',
        src: '/videos/projects/quadruped/quadruped-jumping.mp4',
        poster: '/images/projects/quadruped/quadruped-jumping-poster.jpg',
        alt: 'Simulated quadruped crouching and jumping in MuJoCo',
        caption: 'Jumping, recorded before the battery and electronics were added: about 11 cm of liftoff (7.6 cm at the full 390 g)',
        width: 1280,
        height: 808,
      },
      {
        type: 'video',
        src: '/videos/projects/quadruped/matplotlib-fk-animation.mp4',
        poster: '/images/projects/quadruped/matplotlib-fk-animation-poster.jpg',
        alt: 'Animated 3D Matplotlib visualization of the leg forward kinematics with joint sliders and a foot trajectory trail',
        caption: 'Forward kinematics in Matplotlib: animated joints, live sliders, and foot trail',
        width: 1280,
        height: 808,
      },
    ],
    showcaseMedia: [
      {
        type: 'video',
        src: '/videos/projects/quadruped/quadruped-walking.mp4',
        poster: '/images/projects/quadruped/quadruped-walking-poster.jpg',
        alt: 'Simulated quadruped walking with a crawl gait in MuJoCo',
        caption: 'Walking: statically stable crawl gait in MuJoCo',
        width: 1280,
        height: 808,
      },
      {
        type: 'image',
        src: '/images/projects/quadruped/leg_closeup.jpeg',
        alt: 'Close-up of a quadruped leg',
        caption: 'Coxa, femur, and tibia leg assembly',
        width: 1600,
        height: 1200,
      },
    ],
  },
  {
    slug: 'hexapod',
    tier: 'flagship',
    title: 'Custom Hexapod',
    shortTitle: 'Hexapod',
    teaser:
      'A roughly 70 cm wide six-legged robot: 18 servos, an Arduino Mega and 20+ printed parts. Assembled; locomotion is the current job.',
    chips: ['18 × MG996R servos', '20+ 3D-printed parts', 'Arduino Mega'],
    category: 'Robotics / Mechanical Systems',
    status: 'IN PROGRESS',
    statusNote: 'Mechanical assembly complete / locomotion development ongoing.',
    summary:
      'A custom-built, approximately 70 cm wide hexapod with 18 MG996R servos, an Arduino Mega, and over 20 3D-printed parts.',
    description:
      'A custom-built approximately 70 cm wide hexapod. Hardware includes 18 MG996R servos, an Arduino Mega, and 20+ 3D-printed parts. The work involved mechanical design, 3D printing, servo control, electronics, robot structure, and assembly. The physical robot is assembled but is not currently walking.',
    role: 'Mechanical and electronics builder',
    technologies: ['Arduino Mega', '3D Printing', 'Servo Control', 'Mechanical Design'],
    highlights: [
      'Approx. 70 cm wide robot body',
      '18 MG996R servos',
      '20+ 3D-printed parts',
      'Mechanical assembly complete',
    ],
    sections: ['Overview', 'Mechanical Design', 'Current Status'],
    nextSteps: ['Continue locomotion development'],
    heroMedia: {
      type: 'image',
      src: '/images/projects/hexapod/Hexapod Assembly.jpg',
      alt: 'Full assembled hexapod with blue and white legs and central electronics',
      caption: 'Full assembled Hexapod',
      width: 4032,
      height: 3024,
    },
    galleryImages: [
      { type: 'image', src: '/images/projects/hexapod/hexapod-connections.jpg', alt: 'Hexapod wiring and servo connections', caption: 'Servo and electronics connections', width: 1042, height: 1280 },
      { type: 'image', src: '/images/projects/hexapod/hexapod-sketch-1.jpg', alt: 'Hexapod design sketch', caption: 'Early design sketch', width: 2048, height: 1384 },
      { type: 'image', src: '/images/projects/hexapod/hexapod-sketch-top-view.jpg', alt: 'Hexapod top-view design sketch', caption: 'Top-view layout sketch', width: 1895, height: 1536 },
    ],
    showcaseMedia: [
      { type: 'image', src: '/images/projects/hexapod/hexapod-connections.jpg', alt: 'Hexapod wiring and servo connections', caption: 'Servo and electronics connections', width: 1042, height: 1280 },
      { type: 'image', src: '/images/projects/hexapod/hexapod-sketch-top-view.jpg', alt: 'Hexapod top-view design sketch', caption: 'Top-view design sketch', width: 1895, height: 1536 },
    ],
  },
  {
    slug: 'cubesat-antenna-mechanism',
    tier: 'hardware',
    title: '1U CubeSat Antenna Deployment Mechanism',
    shortTitle: 'CubeSat',
    teaser:
      'Antenna deployment and burn-wire mechanism for a 3D-printed 1U CubeSat model, from a startup internship.',
    chips: ['Burn-wire mechanism', 'CST Studio simulation', 'Onshape'],
    category: 'Space Systems / Mechanical Design',
    status: 'PROTOTYPE',
    statusNote: 'Prototype and simulation work completed; no flight claim made.',
    summary:
      'A mechanical design and fabrication internship project involving a 3D-printed CubeSat model, antenna deployment mechanism, burn-wire mechanism, and CST Studio electromagnetic simulation.',
    description:
      'I worked as a Mechanical Design and Fabrication Intern at a space-technology startup. I worked as part of a team building a 3D-printed CubeSat model. My work included mechanical design ideas, assembly, soldering, an antenna deployment mechanism, a burn-wire mechanism, a steel tape antenna, CST Studio simulation and visualization, and GPS/communication PCB work. I simulated electromagnetic behavior related to the steel tape antenna using CST Studio and explored antenna deployment concepts inspired by Japanese wood joinery. I also presented CubeSat capabilities and applications to founders and trainees.',
    role: 'Mechanical design and fabrication intern',
    technologies: ['Onshape', 'CST Studio', 'Soldering', 'PCB Work', 'Mechanical Design'],
    highlights: [
      '3D-printed CubeSat model',
      'Antenna deployment concept',
      'Burn-wire mechanism',
      'CST Studio electromagnetic simulation',
    ],
    sections: ['Overview', 'Mechanical Design', 'Simulation'],
    heroMedia: {
      type: 'image',
      src: '/images/projects/cubesat/cubesat-model.jpg',
      alt: '3D-printed CubeSat model',
      caption: 'Physical CubeSat prototype',
      width: 1600,
      height: 1200,
    },
    galleryImages: [
      { type: 'image', src: '/images/projects/cubesat/cubesat-assembly.jpg', alt: 'CubeSat model assembly', caption: 'Assembly and fabrication', width: 960, height: 1280 },
      { type: 'image', src: '/images/projects/cubesat/cubesat-antenna.png', alt: 'CST Studio steel tape antenna simulation', caption: 'CST Studio antenna simulation', width: 1145, height: 514 },
      { type: 'image', src: '/images/projects/cubesat/cubesat-team.png', alt: 'CubeSat project team with the model', caption: 'CubeSat project team', width: 1914, height: 1076 },
    ],
    showcaseMedia: [
      { type: 'image', src: '/images/projects/cubesat/cubesat-antenna.png', alt: 'CST Studio steel tape antenna simulation', caption: 'CST Studio antenna simulation', width: 1145, height: 514 },
      { type: 'image', src: '/images/projects/cubesat/cubesat-team.png', alt: 'CubeSat project team with the model', caption: 'CubeSat project team', width: 1914, height: 1076 },
    ],
  },
  {
    slug: 'air-quality-monitor',
    tier: 'hardware',
    title: 'ESP32 Multi-Sensor Air Quality Monitor',
    shortTitle: 'Air Quality',
    teaser:
      'An ESP32 station that reads CO2, ozone, temperature and humidity and shows them on a TFT display.',
    chips: ['ESP32', '5 sensor readings', 'TFT display'],
    category: 'Embedded Systems / IoT',
    status: 'COMPLETED',
    statusNote: 'Completed prototype and demonstration project.',
    summary:
      'A monitoring station built around an ESP32 that integrates CO2, ozone, temperature, humidity, and air-quality sensors with an ILI9341 TFT display.',
    description:
      'Built an air-quality monitoring station around an ESP32. Hardware includes an ESP32 DevKit, ILI9341 TFT, DHT22, MH-Z19E, MQ-131, and ZP07-MP503. The system monitors CO2, ozone, general air quality, temperature, and humidity. Features include a TFT display, serial data streaming, sensor integration, and embedded firmware. There is a demonstration video and project photography.',
    role: 'Independent embedded systems project',
    technologies: ['ESP32', 'Embedded Systems', 'IoT', 'Firmware', 'TFT Display'],
    highlights: [
      'ESP32-based sensing platform',
      'CO2, ozone, humidity, and temperature monitoring',
      'TFT display and serial streaming',
      'Sensor integration and firmware',
    ],
    github: 'https://github.com/mmalpani-star/AIR-QUALITY-MONITOR',
    sections: ['Overview', 'Implementation', 'Results'],
    heroMedia: {
      type: 'image',
      src: '/images/projects/air-quality/AQI.jpeg',
      alt: 'ESP32 air-quality monitor prototype',
      caption: 'ESP32 multi-sensor monitor',
      width: 4032,
      height: 3024,
    },
    galleryImages: [
      { type: 'image', src: '/images/projects/air-quality/AQI readings.jpeg', alt: 'Measurements shown on the air-quality monitor', caption: 'On-device sensor readings', width: 960, height: 1280 },
      { type: 'video', src: '/videos/projects/air-quality/AQI demo.mp4', previewSrc: '/videos/projects/air-quality/aqi-demo-preview.mp4', poster: '/images/projects/air-quality/aqi-demo-poster.jpg', width: 480, height: 848, alt: 'Air quality monitor demonstration video', caption: 'AQI monitor demo' },
      { type: 'video', src: '/videos/projects/air-quality/AQI monitor side view.mp4', poster: '/images/projects/air-quality/aqi-side-view-poster.jpg', width: 848, height: 480, alt: 'Side view of the air quality monitor', caption: 'Monitor side view' },
    ],
    showcaseMedia: [
      { type: 'image', src: '/images/projects/air-quality/AQI readings.jpeg', alt: 'Measurements shown on the air-quality monitor', caption: 'On-device sensor readings', width: 960, height: 1280 },
      { type: 'video', src: '/videos/projects/air-quality/AQI demo.mp4', previewSrc: '/videos/projects/air-quality/aqi-demo-preview.mp4', poster: '/images/projects/air-quality/aqi-demo-poster.jpg', width: 480, height: 848, alt: 'Air quality monitor demonstration video', caption: 'AQI monitor demo' },
    ],
  },
  {
    slug: 'tritonspend-ai',
    tier: 'flagship',
    title: 'TritonSpend AI',
    shortTitle: 'TritonSpend',
    teaser:
      'A live web app that helps UC San Diego students make Dining Dollars and Triton Cash last the whole term.',
    chips: ['Two wallets, to the cent', 'Spending forecasts', 'Next.js + FastAPI'],
    category: 'AI / Web Application',
    status: 'COMPLETED',
    statusNote:
      'Live at tritonspend-ai.vercel.app. Venue stations do not show menus yet because permission to use official UC San Diego dining data has not been granted.',
    summary:
      'A web app that helps UC San Diego students make their Dining Dollars and Triton Cash last to the end of the term.',
    description:
      'Many UC San Diego students find it difficult to manage their Dining Dollars and Triton Cash, and run short by the end of the term. TritonSpend AI helps them become responsible, calculative spenders: it keeps both wallets side by side, tracks a spending trajectory, and forecasts whether each balance will last through any stretch of the quarter. It also recommends nearby food options, and its Food Chat lets students talk about food options and share what they thought of what they had. I built it through vibe coding with GitHub Copilot, ChatGPT and Claude Code.',
    role: 'Independent builder — vibe coding',
    technologies: ['Next.js', 'FastAPI', 'PostgreSQL', 'Vibe coding'],
    highlights: [
      'Dining Dollars and Triton Cash tracked as separate wallets, to the exact cent',
      'Spending trajectory with predicted and ideal paths, plus forecasts for any stretch of the quarter',
      'Food Nearby recommendations and a Food Chat for sharing what you ate',
      'Vibe-coded with GitHub Copilot, ChatGPT and Claude Code',
    ],
    github: 'https://github.com/mmalpani-star/tritonspend-ai',
    externalLinks: [{ label: 'Live app', href: 'https://tritonspend-ai.vercel.app/' }],
    process: [
      'Vibe-coded with GitHub Copilot, ChatGPT and Claude Code.',
      'Next.js frontend deployed on Vercel; FastAPI, SQLAlchemy and PostgreSQL backend.',
      'The spending trajectory uses a transparent, recency-weighted statistical model for each wallet, learned from dated balance updates. It sees net balance changes, never individual purchases.',
      'Forecasts are deterministic: balances are stored in integer cents, with frugal, expected and higher spending scenarios.',
    ],
    challenges: [
      'Official UC San Diego dining menu data is not available to the app yet, so venue stations launch without menus until permission is granted.',
    ],
    nextSteps: ['Add station menus once permission to use official UC San Diego dining data is granted'],
    heroMedia: {
      type: 'image',
      src: '/images/projects/tritonspend/tritonspend-landing.jpg',
      alt: 'TritonSpend AI landing page: "Make your Dining Dollars last."',
      caption: 'Public landing page',
      width: 2880,
      height: 1800,
    },
    gallerySection: {
      eyebrow: 'Product tour',
      title: 'Inside TritonSpend',
    },
    galleryImages: [
      { type: 'image', src: '/images/projects/tritonspend/tritonspend-dashboard-home.jpg', alt: 'TritonSpend dashboard home with navigation for Dashboard, Create Forecast, Food Nearby, Spending Trajectory and Wallet & Alerts', caption: 'Dashboard — signed-in home', width: 2000, height: 1256 },
      { type: 'image', src: '/images/projects/tritonspend/tritonspend-dashboard.jpg', alt: 'TritonSpend dashboard showing Dining Dollars and Triton Cash balances with Create Forecast, Food Nearby and Spending Trajectory tools', caption: 'Dashboard — both wallets and the three tools', width: 2000, height: 1211 },
      { type: 'image', src: '/images/projects/tritonspend/tritonspend-food-nearby.jpg', alt: 'Food Nearby page listing campus dining and Triton Cash spots with search and location', caption: 'Food Nearby — campus dining and Triton Cash spots', width: 2000, height: 1300 },
      { type: 'image', src: '/images/projects/tritonspend/tritonspend-forecast.jpg', alt: 'Forecast form with starting balances, end date, spending scenario, eating habits and forecast history', caption: 'Forecast — eating habits, scenario and history', width: 2000, height: 1300 },
      { type: 'image', src: '/images/projects/tritonspend/tritonspend-problem.jpg', alt: 'TritonSpend explainer: managing two wallets shouldn’t be a guessing game', caption: 'The problem — two wallets, different rules', width: 2000, height: 1300 },
      { type: 'image', src: '/images/projects/tritonspend/tritonspend-trajectory-model.jpg', alt: 'Explainer of the trajectory model: your updates, predicted pace and ideal path', caption: 'The model — your updates, predicted and ideal paths', width: 2000, height: 1300 },
      { type: 'image', src: '/images/projects/tritonspend/tritonspend-spending-trajectory.jpg', alt: 'Spending trajectory chart for Dining Dollars with saved balance, ideal path, forecast plan and warning line', caption: 'Spending trajectory — Dining Dollars', width: 2000, height: 1300 },
    ],
  },
  {
    slug: 'vapict',
    tier: 'software',
    title: 'Vapict',
    shortTitle: 'Vapict',
    teaser: 'An app that helps people quit vaping with psychological methods: craving alerts, usage analytics and daily health alerts.',
    chips: ['Craving-time alerts', 'Usage analytics', 'Daily health alerts'],
    category: 'Health / Web Application',
    status: 'COMPLETED',
    statusNote: 'Live at vapict-app.vercel.app.',
    summary: 'A web app that helps people addicted to vaping quit, with the help of psychological methods.',
    description:
      'Vapict helps people addicted to vaping quit, using psychological methods. It tracks peak craving times and alerts users with notifications to focus on their to-do list, with deadlines and consequences. It shows vape usage analytics with an estimated respiratory impact, and delivers daily peer-reviewed health alerts on the effects of vaping. Built in December 2026.',
    role: 'Independent builder',
    technologies: ['Web app', 'Notifications', 'Analytics'],
    highlights: [
      'Tracks peak craving times and alerts users via notifications to focus on their to-do list, with deadlines and consequences',
      'Vape usage analytics and estimated respiratory impact',
      'Daily peer-reviewed health alerts on the effects of vaping',
    ],
    github: 'https://github.com/mmalpani-star/vapict',
    externalLinks: [{ label: 'Live app', href: 'https://vapict-app.vercel.app/' }],
    heroModel: {
      src: '/models/vapict/vape.glb',
      topNode: 'Object_6',
      label: '3D model of a disposable vape, turning slowly. Use Rotate & zoom to turn it yourself.',
      caption: 'The vape model used in the app: "Vape BerryCloud Conzept" by Fabio Roloff (Sketchfab), CC BY 4.0',
    },
    heroMedia: {
      type: 'image',
      src: '/images/projects/vapict/vapict-onboarding.jpg',
      alt: 'Vapict onboarding: "Which vape do you use?" with puff-count and nicotine-strength choices',
      caption: 'Onboarding — setting up your vape',
      width: 2000,
      height: 1250,
    },
  },
  {
    slug: 'borderpulse',
    tier: 'software',
    title: 'BorderPulse',
    shortTitle: 'BorderPulse',
    teaser:
      'Hackathon logistics tool for border-crossing delays and rerouting. Top 7 of 300+ teams at cOmpiled-16.',
    chips: ['Top 7 of 300+ teams', 'Rerouting decisions', 'Driver communication'],
    category: 'Hackathon / Logistics',
    status: 'PROTOTYPE',
    statusNote: 'Hackathon prototype demonstrated at cOmpiled-16; not a deployed commercial logistics system.',
    summary:
      'A logistics platform concept for dispatchers and receivers that helps evaluate border-crossing conditions, identify delays, and make rerouting decisions.',
    description:
      'BorderPulse addresses uncertainty in cross-border freight logistics. It helps dispatchers evaluate border-crossing conditions, identify delays, and make rerouting decisions. Its core innovation is an automated driver communication workflow that can contact truck drivers and communicate rerouting instructions, reducing the need for manual coordination.',
    role: 'cOmpiled-16 UCSD Hackathon project (2026)',
    technologies: ['Logistics', 'Routing Decisions', 'Driver Communication'],
    github: 'https://github.com/mmalpani-star/borderpulse',
    highlights: [
      'Top 7 out of 300+ teams at the cOmpiled-16 UCSD Hackathon',
      'Built for dispatchers and receivers navigating cross-border freight uncertainty',
      'Border-condition and delay awareness for rerouting decisions',
      'Automated driver communication workflow concept',
    ],
    sections: ['Overview', 'Hackathon / Presentation'],
    achievement: {
      label: 'cOmpiled-16 UCSD Hackathon',
      detail: 'Top 7 · 300+ teams',
    },
    gallerySection: {
      eyebrow: 'Hackathon / presentation',
      title: 'BorderPulse at cOmpiled-16',
    },
    heroMedia: {
      type: 'image',
      src: '/images/projects/borderpulse/borderpulse-presentation.jpeg',
      alt: 'BorderPulse presentation at the cOmpiled-16 UCSD Hackathon',
      caption: 'BorderPulse presentation',
      width: 2000,
      height: 1333,
    },
    galleryImages: [
      {
        type: 'image',
        src: '/images/projects/borderpulse/borderpulse-demo-setup.jpeg',
        alt: 'BorderPulse demo setup during the cOmpiled-16 presentation',
        caption: 'Demo setup',
        width: 2000,
        height: 1333,
      },
      {
        type: 'image',
        src: '/images/projects/borderpulse/borderpulse-demo-walkthrough.jpeg',
        alt: 'BorderPulse product walkthrough projected during the hackathon',
        caption: 'Product walkthrough',
        width: 2000,
        height: 1333,
      },
      {
        type: 'image',
        src: '/images/projects/borderpulse/borderpulse-presentation-wide.jpeg',
        alt: 'BorderPulse team presentation on the cOmpiled-16 stage',
        caption: 'Presentation stage',
        width: 2000,
        height: 1333,
      },
      {
        type: 'video',
        src: '/videos/projects/borderpulse/borderpulse-720p.mp4',
        previewSrc: '/videos/projects/borderpulse/borderpulse-preview.mp4',
        alt: 'BorderPulse project demonstration video',
        caption: 'BorderPulse demo',
        poster: '/images/projects/borderpulse/borderpulse-demo-poster.jpg',
        width: 1280,
        height: 720,
      },
    ],
    showcaseMedia: [
      {
        type: 'video',
        src: '/videos/projects/borderpulse/borderpulse-720p.mp4',
        previewSrc: '/videos/projects/borderpulse/borderpulse-preview.mp4',
        alt: 'BorderPulse project demonstration video',
        caption: 'BorderPulse demo',
        poster: '/images/projects/borderpulse/borderpulse-demo-poster.jpg',
        width: 1280,
        height: 720,
      },
      {
        type: 'image',
        src: '/images/projects/borderpulse/borderpulse-demo-walkthrough.jpeg',
        alt: 'BorderPulse product walkthrough projected during the hackathon',
        caption: 'Product walkthrough',
        width: 2000,
        height: 1333,
      },
    ],
  },
  {
    slug: 'hydrosafe',
    tier: 'hardware',
    title: 'HydroSafe',
    shortTitle: 'HydroSafe',
    teaser:
      'A flood-drainage prototype with pipes, springs and piezoelectric sensors, presented to 100+ visitors.',
    chips: ['Physical prototype', 'Piezoelectric sensors', '100+ visitors'],
    category: 'Environmental Engineering / Embedded Systems / Mechanical Systems',
    status: 'PROTOTYPE',
    statusNote: 'Physical prototype and concept exploration completed for demonstration and presentation.',
    summary:
      'A physical prototype exploring urban flooding and rainwater management through drainage, springs, piezoelectric sensors, and energy-harvesting concepts.',
    description:
      'A physical prototype exploring urban flooding and rainwater management. The prototype combines rainwater drainage, pipes, springs, piezoelectric sensors, mechanical stress, and electrical energy generation concepts. The project explored ways to address water-clogged roads and potholes while experimenting with energy harvesting from mechanical stress. I collaborated with a classmate on hypothetical failure situations and spring-constant ranges. The project was presented at a local science fair to 100+ visitors, including the mayor.',
    role: 'Prototype design and concept exploration',
    technologies: ['Mechanical Design', 'Embedded Systems', 'Sensors', 'Prototype Development'],
    highlights: [
      'Flooding and drainage concept prototype',
      'Pipes, springs, and sensors',
      'Piezoelectric experimentation',
      'Presented to 100+ visitors',
    ],
    externalLinks: [{ label: 'Onshape', href: 'https://cad.onshape.com/documents/438ebb1f40bb653051e5e8/w/b3f7c5fefd5ac8c339d8f030/e/7c8e4e28a8ef38fc77ff96dc' }],
    sections: ['Overview', 'Prototype', 'Presentation'],
    heroMedia: {
      type: 'image',
      src: '/images/projects/hydrosafe/hydrosafe-main.jpg',
      alt: 'HydroSafe physical prototype',
      caption: 'HydroSafe prototype',
      width: 1280,
      height: 960,
    },
    galleryImages: [
      { type: 'image', src: '/images/projects/hydrosafe/hydrosafe-in-progress.jpg', alt: 'HydroSafe prototype during fabrication', caption: 'Prototype in progress', width: 960, height: 1280 },
      { type: 'image', src: '/images/projects/hydrosafe/hydrosafe-interior.jpg', alt: 'Interior of the HydroSafe prototype', caption: 'Interior drainage concept', width: 1280, height: 960 },
      { type: 'image', src: '/images/projects/hydrosafe/hydrosafe-cad.jpeg', alt: 'HydroSafe CAD model', caption: 'CAD model', width: 800, height: 703 },
      { type: 'image', src: '/images/projects/hydrosafe/hydrosafe-team.jpg', alt: 'HydroSafe project team at presentation', caption: 'Project presentation', width: 960, height: 1280 },
    ],
    showcaseMedia: [
      { type: 'image', src: '/images/projects/hydrosafe/hydrosafe-cad.jpeg', alt: 'HydroSafe CAD model', caption: 'CAD model', width: 800, height: 703 },
      { type: 'image', src: '/images/projects/hydrosafe/hydrosafe-in-progress.jpg', alt: 'HydroSafe prototype during fabrication', caption: 'Prototype in progress', width: 960, height: 1280 },
    ],
  },
];

const tierOrder: Record<ProjectTier, number> = { flagship: 0, hardware: 1, software: 2 };

/** Projects in presentation order (stable within each tier). */
export const displayProjects: Project[] = [...projects].sort((a, b) => tierOrder[a.tier] - tierOrder[b.tier]);

export type HeroAnnotation = {
  /** Anchor position as a fraction of the image width / height. */
  x: number;
  y: number;
  label: string;
  value: string;
  side: 'left' | 'right';
};

/**
 * Hero callouts. Every value is taken from the verified project data above
 * (hexapod and quadruped highlights / status notes).
 */
export const heroAnnotations: { desktop: HeroAnnotation[]; mobile: HeroAnnotation[]; desktopSpan: string } = {
  desktop: [
    { x: 0.52, y: 0.36, label: 'Hexapod', value: 'Mechanical assembly complete', side: 'right' },
    { x: 0.696, y: 0.61, label: 'Actuation', value: '18 × MG996R servos', side: 'right' },
    { x: 0.886, y: 0.457, label: 'Structure', value: '20+ 3D-printed parts', side: 'left' },
  ],
  desktopSpan: '≈ 70 cm wide',
  mobile: [
    { x: 0.38, y: 0.31, label: 'Quadruped', value: '4 × 3-DOF legs', side: 'right' },
    { x: 0.79, y: 0.62, label: 'Leg', value: 'Coxa · Femur · Tibia', side: 'left' },
  ],
};

export const currentlyBuilding: {
  organization: string;
  team: string;
  location: string;
  dates: string;
  status: ProjectStatus;
  summary: string;
  description: string;
} = {
  organization: 'Triton Robotics',
  team: 'Electronics Member',
  location: 'UC San Diego',
  dates: 'Aug 2026 – Present',
  status: 'COMPLETED',
  summary:
    'Designed and built a CAN FD transceiver breakout board as my capstone, after training on the legacy center board and an LM555 timer circuit.',
  description:
    'Worked on the legacy center-board design by reviewing power and signal distribution, modified the PCB during week 2, and built a LM555 timer circuit on a general-purpose board during training. For the capstone, I designed and built a CAN FD transceiver breakout board, with PCB Version 1 followed by PCB Version 3.',
};

export const experience: Experience[] = [
  {
    title: 'Mechanical Design & Fabrication Intern',
    organization: 'Space Technology / Aeronautical Rocketry startup',
    dates: 'Jun 2025 – Jul 2025',
    summary: '3D-printed CubeSat model, antenna deployment mechanism, assembly and soldering.',
    details: ['3D-printed CubeSat model work', 'Antenna deployment mechanism design and testing support', 'Assembly and soldering support'],
  },
  {
    title: 'Machine Learning Intern',
    organization: 'IIT Kanpur / Techkriti',
    dates: 'Jan 2025 – Feb 2025',
    summary: 'SVM handwritten-digit classifier in Python, plus the IIT Kanpur Python for AI/ML certification.',
    details: [
      'Fundamental machine learning and linear algebra study',
      'SVM-based handwritten digit classifier using Python and scikit-learn',
      'Completed the IIT Kanpur Certification Program on Python for Artificial Intelligence, Machine Learning, and Deep Learning, organized by the Department of Electrical Engineering (1–28 June 2024)',
    ],
    images: [
      {
        src: '/images/experience/iitk-python-ai-ml-certificate.jpg',
        alt: 'IIT Kanpur certificate for the Certification Program on Python for Artificial Intelligence, Machine Learning, and Deep Learning',
        caption: 'Python for AI, ML & Deep Learning certificate',
        width: 1400,
        height: 939,
      },
    ],
  },
  {
    title: 'Electronics Member',
    organization: 'Triton Robotics',
    location: 'UC San Diego',
    dates: 'Aug 2026 – Present',
    isCurrent: true,
    summary: 'Designed and built a CAN FD transceiver breakout board as my capstone: PCB V1, then V3.',
    details: [
      'Reviewed an older center-board design for power and signal distribution',
      'Modified the center-board PCB during week 2 of training',
      'Built an LM555 timer circuit on a general-purpose board during week 1 and week 3 training',
      'Designed and built a CAN FD transceiver breakout board as the capstone project',
      'Soldered through-hole and SMD components onto boards, assembled PCBs and reviewed datasheets',
    ],
    images: [
      {
        src: '/images/experience/lm555.jpg',
        alt: 'LM555 timer circuit prototype',
        caption: 'LM555 timer prototype',
        label: 'LM555',
        width: 827,
        height: 1536,
      },
      {
        src: '/images/experience/caps_1.png',
        alt: 'CAN FD transceiver breakout board PCB Version 1 layout with bottom-layer copper',
        caption: 'Initial PCB layout — bottom-layer copper',
        label: 'PCB V1',
        width: 1064,
        height: 1128,
      },
      {
        src: '/images/experience/caps_3.png',
        alt: 'CAN FD transceiver breakout board PCB Version 3 layout with top-layer copper',
        caption: 'Final PCB layout — top-layer copper',
        label: 'PCB V3',
        width: 498,
        height: 792,
      },
    ],
    videos: [
      {
        src: '/videos/experience/lm555 demo.mp4',
        alt: 'LM555 timer demonstration',
        poster: '/images/experience/lm555-demo-poster.jpg',
        caption: 'LM555 timer demonstration',
      },
    ],
  },
  {
    title: 'Founder',
    organization: 'pickleitdown',
    location: 'Surat, Gujarat',
    dates: 'May 2024 – Dec 2025',
    summary: 'Founded a local pickleball community of 100+ players and ran its tournaments.',
    details: [
      'Organised pickleball tournaments in the locality and formed a community of 100+ pickleball enthusiasts',
      'Co-ordinated between venue owners, vendors, players and sponsors for tournaments, making four figures in revenue',
      'Handled social media for regular updates and posted content from tournaments for audience growth',
    ],
    socialLink: {
      label: 'Pickle It Down on Instagram',
      href: 'https://www.instagram.com/_pickleitdown_',
    },
    images: [
      {
        src: '/images/experience/pickle-it-down-tournament.jpeg',
        alt: 'Pickle It Down tournament winners on the court',
        caption: 'Pickle It Down tournament',
        width: 960,
        height: 1280,
      },
    ],
  },
];

export const education: Education[] = [
  {
    institution: 'University of California San Diego',
    degree: 'B.S. Artificial Intelligence',
    expectedGraduation: 'June 2030',
  },
];

export const awards: Award[] = [
  {
    name: 'SanD Hacks 2026',
    detail: 'Placed 1st — Best Use of Tiger Data track, out of 200+ teams',
    year: '2026',
    figure: '1st',
    context: '— Best Use of Tiger Data track · 200+ teams',
  },
  {
    name: 'cOmpiled-16 UCSD Hackathon',
    detail: 'Top 7 out of 300+ teams',
    year: '2026',
    figure: 'Top 7',
    context: 'of 300+ teams',
  },
  {
    name: 'International Computer Science Competition Finalist',
    detail: 'Finalist — top 500 out of 10,000 participants',
    year: '2025',
    figure: 'Top 500',
    context: 'of 10,000 participants',
  },
  { name: 'Mental Math World Cup', detail: 'Rank 411 / 8600 globally', year: '2025' },
  {
    name: 'Aryabhatta National Math Competition',
    detail: 'National Rank 639 out of 10,000',
    year: '2025',
    figure: '#639',
    context: 'of 10,000 nationally',
  },
  {
    name: 'Ramanujan National Math Competition',
    detail: 'National Rank 373 out of 6,000',
    year: '2024',
    figure: '#373',
    context: 'of 6,000 nationally',
  },
];

export const technicalInterests = [
  'Computer Vision',
  'Vision-Language-Action Models',
  'Consumer Robotics',
  'Custom Motors for Robot Joints',
  'Tesla Full Self-Driving Chips',
  'Reinforcement Learning',
];

export const verifiedSkills = {
  programming: ['Python', 'Java', 'C/C++', 'TypeScript'],
  engineering: ['Embedded Systems', 'PCB Design', 'Soldering', 'IoT Systems', 'Vibe Coding', '3D Printing'],
  software: ['Onshape', 'GitHub', 'EasyEDA', 'CST Studio', 'Claude Code', 'Codex'],
};

export const contactLinks: ContactLink[] = [
  { label: 'GitHub', href: 'https://github.com/mmalpani-star' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/malpanimadhav' },
  { label: 'Handshake', href: 'https://ucsd.joinhandshake.com/profiles/tg66pu' },
  { label: 'Instagram', href: 'https://www.instagram.com/madhav_malpani105/' },
];

export const secondaryWork: SecondaryWork[] = [
  {
    title: 'Gesture-Controlled Drone',
    teaser: 'Soldered ESP32 board, printed parts and CAD. Not completed, and listed anyway.',
    details: ['ESP32 board soldering', '3D-printed components', 'CAD work', 'Project was not successfully completed'],
  },
  {
    title: 'ROV',
    teaser: 'CAD study of an underwater ROV with a clear front dome and two ducted thrusters.',
    details: ['CAD/modeling project', 'Primarily visual/CAD work'],
    image: {
      src: '/images/projects/rov/rov-cad.jpg',
      alt: 'CAD model of an ROV with a cylindrical hull, clear front dome and two ducted thrusters',
      width: 1264,
      height: 1102,
    },
  },
  {
    title: 'Machine Learning',
    details: [
      'Participated in an IIT Kanpur machine-learning training program',
      'Studied foundational machine learning and linear algebra concepts',
      'Worked on an SVM-based handwritten digit classifier using Python and scikit-learn',
      'Development involved AI-assisted coding',
    ],
  },
  {
    title: 'Pickle It Down',
    details: [
      'Co-founded a pickleball community built around tournaments and social meetups',
      'Organised games for 50+ players and handled venue logistics, catering, and match scheduling',
      'Built engagement through Instagram updates, event promotions, and community communication',
      'Created a welcoming environment where players could meet new people and play together',
      'Motto: “We connect, you play.”',
    ],
  },
];

export type AboutPanelId =
  | 'naruto'
  | 'onepiece'
  | 'sketchbook'
  | 'basketball'
  | 'football'
  | 'gaming'
  | 'dhurandhar'
  | 'yjhd'
  | 'pickleball';

export type AboutImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position, for keeping faces in frame when a photo is cropped. */
  position?: string;
  /** Printed under the image when the panel pins its images as a gallery. */
  caption?: string;
};

/**
 * Full-bleed media behind a panel's copy. The file may not exist yet — the
 * panel renders without it and shows nothing broken until it is dropped in.
 */
export type AboutMedia = {
  kind: 'image' | 'video';
  src: string;
  alt: string;
  /** CSS object-position, for keeping the subject in frame when cropped. */
  position?: string;
  /** Still shown for a video before it plays, and under reduced motion. */
  poster?: string;
  /**
   * `cover` (default) fills the frame and crops the edges; `contain` shows the whole
   * image at its own aspect ratio on paper. Neither ever stretches or distorts it.
   */
  fit?: 'cover' | 'contain';
  /** Lays a printed halftone screen over the image. */
  halftone?: boolean;
  /** The media's own pixel size. Needed when `reserve` is set. */
  width?: number;
  height?: number;
  /**
   * Size the panel from the media: the panel reserves the media's own aspect-ratio
   * height along its top edge (at the panel's width), with the copy underneath. The
   * media is never stretched and the frame never holds empty space for it.
   */
  reserve?: boolean;
  /**
   * Hard black-and-white manga treatment: deep blacks, crisp whites, no white wash
   * over the picture. Copy is kept legible by a gradient local to the text instead.
   */
  ink?: boolean;
  /** Keeps the picture's own colours instead of the black-and-white print look. */
  color?: boolean;
};

export type AboutPanel = {
  id: AboutPanelId;
  title: string;
  tag?: string;
  line: string;
  /** Japanese onomatopoeia used as manga-style sound type on the panel. */
  sfx: string;
  sfxRoman: string;
  stats?: Array<{ figure: string; label: string }>;
  /** Fills the frame behind the copy. */
  media?: AboutMedia;
  /** Laid out as drawings pinned to the page, rather than filling the frame. */
  images?: AboutImage[];
  /** Optional button out to media hosted elsewhere. */
  link?: { label: string; href: string; icon?: 'play' };
  /** Further buttons of the same kind, shown after `link`. */
  moreLinks?: Array<{ label: string; href: string; icon?: 'play' }>;
};

/** "About Me" panels. The lines are mine; every number below is verified. */
export const aboutPanels: AboutPanel[] = [
  {
    id: 'naruto',
    media: {
      kind: 'image',
      src: '/images/about/naruto-sasuke.gif',
      poster: '/images/about/naruto-sasuke-still.jpg',
      alt: 'Animated clip of Naruto and Sasuke facing each other',
      // The GIF is only 220 x 122 px, so the frame is sized to it (`reserve`) rather than
      // the GIF being stretched to fill a tall frame. Same ink treatment as One Piece.
      fit: 'contain',
      position: '50% 0%',
      width: 220,
      height: 122,
      reserve: true,
      halftone: true,
      ink: true,
      color: true,
    },
    title: 'Naruto',
    tag: 'Anime',
    line: 'A kid everyone wrote off who talked his way into their respect instead. What stuck with me is that people change when somebody refuses to give up on them.',
    sfx: 'ドドド',
    sfxRoman: 'do-do-do',
  },
  {
    id: 'onepiece',
    media: {
      kind: 'image',
      src: '/images/about/one-piece.webp',
      alt: 'Artwork for the One Piece panel',
      fit: 'cover',
      halftone: true,
      ink: true,
      color: true,
    },
    title: 'One Piece',
    tag: 'Anime',
    line: 'A crew that only works because each person is the best in the world at one thing. Twenty years of build-up and the payoffs still land.',
    sfx: 'ゴゴゴ',
    sfxRoman: 'go-go-go',
  },
  {
    id: 'dhurandhar',
    // The poster is pinned in the frame; it shows only if the file exists in public/images/about/.
    images: [
      {
        src: '/images/about/dhurandhar.webp',
        alt: 'Poster for Dhurandhar',
        width: 860,
        height: 1075,
      },
    ],
    title: 'Dhurandhar',
    tag: 'Ranveer Singh',
    line: 'Pure energy on screen — versatile, relentless, impossible to look away from.',
    sfx: 'ドン',
    sfxRoman: 'don',
  },
  {
    id: 'yjhd',
    images: [
      {
        src: '/images/about/yjhd.webp',
        alt: 'Poster for Yeh Jawaani Hai Deewani',
        width: 663,
        height: 960,
      },
    ],
    title: 'Yeh Jawaani Hai Deewani',
    tag: 'Ranbir Kapoor',
    line: 'His eyes has magic.',
    sfx: 'キラキラ',
    sfxRoman: 'kira-kira',
  },
  {
    id: 'basketball',
    media: {
      kind: 'image',
      src: '/images/about/steph.jpg',
      alt: 'Stephen Curry in a Golden State Warriors jersey, mid-game',
      position: '64% 12%',
      ink: true,
      color: true,
    },
    title: 'Basketball',
    line: 'The guy who changed the game. He made his name despite of many people criticising him of shorter physique.',
    sfx: 'ダンッ',
    sfxRoman: 'dan',
    link: {
      label: 'Watch my clips',
      href: 'https://drive.google.com/drive/u/1/folders/1ISrfXgmy38kSxyzci-PoVIVqRD_ScAoK',
    },
  },
  {
    id: 'football',
    media: {
      kind: 'image',
      src: '/images/about/messi.webp',
      alt: 'Lionel Messi in a tuxedo holding the golden ball trophy',
      position: '52% 30%',
      ink: true,
      color: true,
    },
    title: 'Football',
    line: 'So tough — gets up every time after defenders rush at his tiny physique.',
    sfx: 'ゴール',
    sfxRoman: 'goal',
  },
  {
    id: 'sketchbook',
    title: 'Sketchbook',
    tag: 'Pencil on paper',
    line: 'I draw the characters I grew up watching. Mostly graphite, mostly erasing.',
    sfx: 'サラサラ',
    sfxRoman: 'sara-sara',
    images: [
      {
        src: '/images/about/sketch-madara.jpg',
        alt: 'My pencil sketch of an anime character in close-up, drawn in graphite',
        width: 1600,
        height: 1127,
      },
      {
        src: '/images/about/sketch-luffy.jpg',
        alt: 'My pencil sketch of an anime character mid-stride, drawn in graphite',
        width: 1230,
        height: 1600,
      },
      {
        src: '/images/about/sketch-3.jpg',
        alt: 'My pencil sketch of an anime character resting their chin on one hand and smiling, drawn in graphite',
        width: 1598,
        height: 1484,
      },
    ],
    link: {
      label: 'More sketches',
      href: 'https://drive.google.com/file/d/10oRPXTAAyJoOJO5X2qSbGZPMYnK11K17/view?usp=drive_link',
    },
  },
  {
    id: 'gaming',
    media: {
      kind: 'image',
      src: '/images/about/reyna.webp',
      alt: 'Reyna from Valorant holding a rifle, in front of her name on a red background',
      position: '72% 50%',
      ink: true,
      color: true,
    },
    title: 'Gaming',
    tag: 'Valorant',
    line: 'Valorant with my friends, most nights. Reading a round, calling it out and trusting four other people to follow taught me more about leading than any title has — and it is where some of my closest friendships came from.',
    sfx: 'バン',
    sfxRoman: 'ban',
    link: {
      label: 'Watch My Streams',
      href: 'https://www.youtube.com/@gamer-d5l6o/streams',
      icon: 'play',
    },
  },
  {
    id: 'pickleball',
    title: 'Pickle It Down',
    tag: 'Co-founder · May 2024 – Jan 2026',
    line: 'I started a pickleball community, then ran the venues, the fixtures and the catering. We connect, you play.',
    sfx: 'パンッ',
    sfxRoman: 'pan',
    stats: [
      { figure: '50+', label: 'players' },
      { figure: '51,781+', label: 'reel views' },
      { figure: '~8,000', label: 'profile visits a month' },
      { figure: '~₹50,000', label: 'revenue' },
    ],
    media: {
      kind: 'image',
      src: '/images/experience/pickle-it-down-tournament.jpeg',
      alt: 'Pickle It Down tournament players with the trophy',
      // Bias upward so the players' faces stay in frame on a wide crop.
      position: '52% 33%',
    },
    link: {
      label: 'Visit our Instagram',
      href: 'https://www.instagram.com/_pickleitdown_',
    },
  },
];
