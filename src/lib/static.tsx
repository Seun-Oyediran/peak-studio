export const tagOptions = [
  {
    id: 1,
    label: "All",
    value: "all",
  },
  {
    id: 2,
    label: "WebGL",
    value: "webgl",
  },
  {
    id: 3,
    label: "AI",
    value: "ai",
  },
  {
    id: 4,
    label: "Branding",
    value: "branding",
  },
  {
    id: 5,
    label: "Exploration",
    value: "exploration",
  },
  {
    id: 6,
    label: "Web3",
    value: "web3",
  },
  {
    id: 7,
    label: "Art",
    value: "art",
  },
] as const;

type TagValue = Exclude<(typeof tagOptions)[number]["value"], "all">;

export const projectSlugMap = {
  gr333d: 0,
  superbase: 1,
  "chair-configurator": 2,
  fomoed: 3,
  ghaffie: 4,
  cheq: 5,
  "native-soil": 6,
  umi: 7,
  "layered-cards": 8,
  "infographics-experiment": 9,
  "spinning-carousel": 10,
  "ai-image-generation": 11,
  "ai-landing": 12,
  "basketball-cards": 13,
  "circle-arc": 14,
  "curved-carousel": 15,
  "draggable-video-cards": 16,
  "film-strip": 17,
  "glass-portfolio": 18,
  "gooey-hover": 19,
  "perspective-carousel": 20,
  "texture-manipulation": 21,
};

export const projects: {
  id: number;
  name: string;
  slug: string;
  tag: TagValue[];
  video: string;
  description: string;
  details?: string;
  visibleTags?: string[];
  smallTag?: string[];
  link?: string;
}[] = [
  {
    id: 0,
    name: "Gr333d",
    slug: "gr333d",
    tag: ["webgl"],
    video: "/media/videos/projects/gr333d.m4v",
    description: "Documenting What the teams listening to.",
    details:
      "At the studio, we listen to a lot of music, some good, some not so good, and some straight up terrible, we also make a lot of explorations, so we decided to combine both those things in the spring of 2024, combining the best of our albums into an infinite grid, letting you get lost in the void of absolutely brilliant albums.",
    visibleTags: ["Portfolio Design", "Creative Direction", "Web Development"],
    smallTag: ["Webgl", "Music"],
    link: "https://gr333d.rndrealm.com/",
  },

  {
    id: 1,
    name: "Superbase",
    slug: "superbase",
    tag: ["web3"],
    video: "/media/videos/projects/superbase.m4v",
    description:
      "A cross-chain bridge aggregator that helps users move and swap tokens across blockchains.",
    details:
      "Superbase is a Web3 tool that simplifies cross-chain asset movement. Powered by Bungee, it aggregates bridges and decentralised exchanges to find the most efficient routes for token bridging and onchain swaps. By unifying liquidity and prioritising clarity, Superbase reduces transfer friction while keeping users in control, with transparent fees limited to gas or bridge costs.",
    visibleTags: [
      "Web3 Product Design",
      "Web3 Development",
      "Motion & Visual Design",
    ],
    smallTag: ["Web3"],
    link: "https://superbase.rndrealm.com/",
  },

  {
    id: 2,
    name: "Chair Configurator",
    slug: "chair-configurator",
    tag: ["webgl"],
    video: "/media/videos/projects/chair-configurator.m4v",
    description: "Documenting What the teams listening to.",
    details:
      "The Chair Configurator is an interactive web showcase that lets users explore and customise a chair in real time. Visitors can rotate the model in 3D and adjust colours, materials, and components. Built with a focus on performance and visual clarity, it demonstrates how immersive, responsive product customisation can seamlessly exist in the browser.",
    visibleTags: [
      "3D Web Experience",
      "UI & UX Design",
      "Interactive Development",
    ],
    smallTag: ["WebGL", "3D"],
    link: "https://chair-configurator.rndrealm.com/",
  },

  {
    id: 3,
    name: "Fomoed",
    slug: "fomoed",
    tag: ["web3"],
    video: "/media/videos/projects/fomoed.m4v",
    description: "Documenting What the teams listening to.",
    details:
      "Fomoed is an all-in-one trading platform offering real-time market data, on-chain insights, social sentiment, and news in a single terminal. Traders can access Spot, Margin, and Futures markets, trade across top DEXs, and use copy trading. The platform also delivers research, macro updates, and alerts, with a design focused on making complex trading intuitive and accessible.",
    visibleTags: [
      "Product Design & Development",
      "Trading Terminal UX",
      "Data visualization and interaction",
    ],
    smallTag: ["Web3", "Trading"],
    link: "https://dashboard.fomoed.io/dashboard",
  },

  {
    id: 4,
    name: "Ghaffie",
    slug: "ghaffie",
    tag: ["art", "branding"],
    video: "/media/videos/projects/ghaffie.m4v",
    description: "Documenting What the teams listening to.",
    details:
      "Ghaffie is a clean, minimal portfolio website for a photographer and videographer, designed to showcase work without distraction. Strong visuals and simple navigation let projects speak for themselves, while a cohesive layout creates visual rhythm. The site also includes a concise resume and background, supporting collaborations, client inquiries, and creative opportunities.",
    visibleTags: ["Portfolio Design", "Creative Direction", "Web Development"],
    smallTag: ["Portfolio"],
    link: "https://www.gafarmudathir.com/",
  },

  {
    id: 5,
    name: "Cheq",
    slug: "cheq",
    tag: ["web3"],
    video: "/media/videos/projects/cheq.m4v",
    description: "Documenting What the teams listening to.",
    details:
      "Cheq is a prediction market platform that helps users explore token insights and place bets with clarity. The dashboard aggregates real-time market data and prediction metrics into an intuitive interface, making trends and probabilities easy to understand. Designed for usability alongside deep data, Cheq enables confident, informed interaction with prediction markets.",
    visibleTags: [
      "Dashboard Design",
      "Data Visualization",
      "UX & Front-End Development",
    ],
    smallTag: ["Web3", "Prediction"],
    link: "https://cheq.rndrealm.com/",
  },

  {
    id: 6,
    name: "Native Soil",
    slug: "native-soil",
    tag: ["art", "branding"],
    video: "/media/videos/projects/native-soil-exp.m4v",
    description: "Documenting What the teams listening to.",
    details:
      "Native Soil is an art exhibition by Zari Olawale Adio exploring memory, migration, and identity through West African philosophies and personal history. It reflects on living between cultures and what is carried or left behind. Physical artworks were paired with a custom website and interactive digital elements, extending the experience beyond the gallery in a thoughtful, intentional way for visitors.",
    visibleTags: ["Art Direction", "Web Experience", "Motion & Visual Design"],
    smallTag: ["Art", "Motion"],
    link: "https://native-soil.vercel.app/",
  },

  {
    id: 7,
    name: "Umi",
    slug: "umi",
    tag: ["webgl"],
    video: "/media/videos/projects/umi.m4v",
    description: "Documenting What the teams listening to.",
    details:
      "UMI is an interactive exhibition platform that gives artists and creators space to showcase work on flat canvases or within immersive 3D environments. Audiences can freely explore creative worlds through intuitive navigation and interactive elements. Designed to be visually rich and flexible, UMI supports diverse formats while making the exploration of digital art accessible, engaging, and memorable.",
    visibleTags: [
      "3D Web Experience",
      "Exhibition Design",
      "Interactive Development",
    ],
    smallTag: ["WebGL"],
    // link: "https://umi-flax.vercel.app/",
  },

  {
    id: 8,
    name: "Layered Cards",
    slug: "layered-cards",
    tag: ["exploration", "webgl"],
    video: "/media/videos/projects/layered-cards.m4v",
    description: "Stacked card interaction design.",
    details:
      "A subtle motion exploration built around layered cards. Four images of varying sizes and opacity stack in depth, creating a soft sense of hierarchy.",
    visibleTags: ["Motion Design", "UI Exploration", "3D Design"],
    smallTag: ["Exploration", "WebGL", "Motion"],
    link: "https://layered-cards.rndrealm.com/",
  },

  {
    id: 9,
    name: "Infographics Experiment",
    slug: "infographics-experiment",
    tag: ["exploration", "branding"],
    video: "/media/videos/projects/infographics-exp.m4v",
    description: "Animated data visualization.",
    details:
      "A card based motion exploration that begins with two animated spheres entering the scene and expanding into side-by-side analytics cards. Metrics animate into place, establishing context and hierarchy, before two additional rectangular cards scale in above and below. The sequence explores transformation, rhythm, and clarity in data-driven UI motion.",
    visibleTags: ["Motion Design", "UI Exploration"],
    smallTag: ["Exploration", "Motion"],
  },

  {
    id: 10,
    name: "Spinning Carousel",
    slug: "spinning-carousel",
    tag: ["webgl", "exploration"],
    video: "/media/videos/projects/spinning-carousel.m4v",
    description: "Dynamic spinning carousel effect.",
    details:
      "A 3D motion exploration built around a vertical row of images gently curved into a rotating loop. Part of the loop extends beyond the screen, enhancing depth. On the opposite side, text descriptions rotate in the reverse direction, aligning at the center when an image comes into focus. Together, image and text form a continuous, synchronized loop.",
    visibleTags: ["Motion Design", "UI Exploration", "WebGL"],
    smallTag: ["WebGL", "Exploration"],
  },

  {
    id: 11,
    name: "AI Image Generation",
    slug: "ai-image-generation",
    tag: ["ai", "exploration"],
    video: "/media/videos/projects/ai-image-generation.m4v",
    description: "Exploring AI-powered image generation.",
    details:
      "A 3D motion exploration built around a plane surface with four image cards resting in space. Initially rendered in black and white, a wave passes through the surface, distorting the cards’ amplitude as it moves. As the wave travels across each card, color is gradually revealed, exploring transformation, depth, and progression through motion.",
    visibleTags: ["3D motion", "Motion design", "WebGL"],
    smallTag: ["AI", "WebGL", "Exploration"],
  },

  {
    id: 12,
    name: "AI Landing",
    slug: "ai-landing",
    tag: ["ai"],
    video: "/media/videos/projects/ai-landing.m4v",
    description: "AI-focused landing page design.",
    details:
      "A concept hero section exploring AI restoration. A central visual asset appears intentionally obfuscated on load, creating intrigue. On hover, the asset is restored to clarity, then gradually returns to its distorted state. The interaction uses reveal and degradation to visually express the idea of AI-driven restoration.",
    visibleTags: ["Hero section", "Motion design", "UI exploration"],
    smallTag: ["AI", "Exploration"],
  },

  {
    id: 13,
    name: "Basketball Cards",
    slug: "basketball-cards",
    tag: ["webgl", "exploration"],
    video: "/media/videos/projects/basketball-cards.m4v",
    description: "Interactive basketball trading cards.",
    details:
      "A motion exploration featuring a vertical list of basketball collector-style cards arranged in depth. The central card sits closest to the viewer, while cards recede toward the edges. As the list scrolls, cards gradually fade in and out, creating a smooth sense of focus, depth, and progression through motion.",
    visibleTags: ["Motion design", "Experimental UI"],
    smallTag: ["WebGL", "Exploration", "motion"],
  },

  {
    id: 14,
    name: "Circle Arc",
    slug: "circle-arc",
    tag: ["webgl", "exploration"],
    video: "/media/videos/projects/circle-arc.m4v",
    description: "Creative circular arc animations.",
    details:
      "A 3D motion exploration built around a horizontal row of images positioned in space. As the scene scrolls, the images shift in perspective, moving into the distance and exiting out of view to the right. An RGBA distortion effect appears during motion, emphasising depth, speed, and spatial transition.",
    visibleTags: ["WebGL", "3D Motion "],
    smallTag: ["WebGL", "Exploration"],
  },

  {
    id: 15,
    name: "Curved Carousel",
    slug: "curved-carousel",
    tag: ["webgl", "exploration"],
    video: "/media/videos/projects/curved-carousel.m4v",
    description: "3D curved carousel experience.",
    details:
      "A carousel motion exploration presented in both horizontal and vertical layouts. Images follow a sine-based path, where the center sits closest to the viewer’s plane and the edges curve away, forming a subtle semicircular depth effect. The interaction explores perspective, flow, and spatial hierarchy within familiar carousel patterns.",
    visibleTags: ["Motion Design", "UI Exploration", "WebGL"],
    smallTag: ["WebGL", "Exploration", "Motion"],
  },

  {
    id: 16,
    name: "Draggable Video Cards",
    slug: "draggable-video-cards",
    tag: ["webgl", "exploration"],
    video: "/media/videos/projects/draggable-video-cards.m4v",
    description: "Interactive draggable card interface.",
    details:
      "An interactive exploration featuring draggable cards in varying sizes, each textured with video. Users can freely reposition the cards, creating a tactile interaction that explores scale, layering, and direct manipulation in motion-driven interfaces. Inspired by the work of Orage Studio (https://orage.studio/).",
    visibleTags: ["WebGL", "Interaction design", "Motion Design"],
    smallTag: ["WebGL", "Exploration"],
  },
  {
    id: 17,
    name: "Film Strip",
    slug: "film-strip",
    tag: ["exploration", "webgl"],
    video: "/media/videos/projects/film-strip-1.m4v",
    description: "Cinematic film strip animation.",
    details:
      "A 3D motion exploration featuring three rows of images folded into circular forms and stacked vertically. Each ring rotates in alternating directions, creating layered motion and visual contrast. The interaction explores repetition, rotation, and depth through continuous, rhythmic movement.",
    visibleTags: ["Motion Design", "UI Exploration", "WebGL"],
    smallTag: ["Exploration"],
  },

  {
    id: 18,
    name: "Glass Portfolio",
    slug: "glass-portfolio",
    tag: ["exploration", "branding"],
    video: "/media/videos/projects/glass-portfolio.m4v",
    description: "Glassmorphism portfolio design.",
  },

  {
    id: 19,
    name: "Gooey Hover",
    slug: "gooey-hover",
    tag: ["webgl", "exploration"],
    video: "/media/videos/projects/goey-hover.m4v",
    description: "Liquid hover effect exploration.",
    details:
      "A canvas-based motion exploration that begins empty, then reveals three black-and-white images drawn in with a sketch-like animation. On hover, a fluid, gooey shape flows over each image, introducing color and contrast. The interaction explores reveal, texture, and playful transformation through motion.",
    visibleTags: ["Motion Design", "UI Exploration", "WebGL"],
    smallTag: ["WebGL", "Exploration"],
  },

  {
    id: 20,
    name: "Perspective Carousel",
    slug: "perspective-carousel",
    tag: ["webgl", "exploration"],
    video: "/media/videos/projects/perspective-carousel.m4v",
    description: "3D perspective carousel.",
    details:
      "A 3D carousel exploration where images are arranged along a curved path resembling half of a hexagon. As images move along the curve, those at the edges appear stretched, gradually unstretching as they reach the center. The motion explores geometry, deformation, and perspective to create a dynamic sense of spatial flow.",
    visibleTags: ["Motion Design", "UI Exploration", "WebGL"],
    smallTag: ["WebGL", "Exploration"],
  },

  {
    id: 21,
    name: "Texture Manipulation",
    slug: "texture-manipulation",
    tag: ["webgl", "exploration"],
    video: "/media/videos/projects/texture-manipulation.m4v",
    description: "Creative texture manipulation experiment.",
    details:
      "A texture-manipulation exploration built around a grid of cards. A single video texture initially spans the entire grid, then transitions to live on individual cards. The sequence continues as the cards morph into circular forms, exploring continuity, fragmentation, and transformation of motion across surfaces.",
    visibleTags: ["Motion Design", "UI Exploration", "WebGL"],
    smallTag: ["WebGL", "Exploration"],
  },
];

export type IProject = (typeof projects)[0];

export const ourTermsList = [
  {
    id: 1,
    title: "Services",
    details:
      "We offer design and development services primarily through a monthly retainer, as well as custom one-off projects such as MVPs, landing pages, branding, and graphic design.",
    list: [],
  },
  {
    id: 2,
    title: "Monthly Retainer (Capacity-Based)",
    details:
      "Our retainer provides ongoing access to our design and development capacity each month. This means we allocate time and creative resources to work on your requests on an ongoing basis.",
    list: [
      "Requests are handled based on priority and capacity.",
      "The retainer is not “unlimited” work.",
      "If requests exceed what can reasonably be handled within a month, they may be deferred, scoped separately, or quoted as additional work with your approval.",
    ],
  },
  {
    id: 3,
    title: "Custom & One Off Projects",
    details:
      "Specific projects (e.g. MVP builds, landing pages, branding work) are scoped individually. Deliverables, timelines, and pricing are agreed on before work begins. Requests outside the agreed scope may require a new quote.",
    list: [],
  },
  {
    id: 4,
    title: "Payments, Cancellations & Pauses",
    details: "",
    list: [
      "All payments are made upfront.",
      "Payments are non-refundable, including retainers and one-off projects.",
      "Retainers may be canceled only before the next billing cycle begins.",
      "Retainers may be paused upon request. Work resumes once the retainer is reactivated.",
      "Work already completed or in progress remains billable and non-refundable.",
    ],
  },
  {
    id: 5,
    title: "Review & Acceptance of Work",
    details: "",
    list: [
      "Clients have 3 days to review delivered work and request changes.",
      "If no feedback is provided within this window, the work is considered accepted.",
      "Use of the work in any form also counts as acceptance.",
      "Revisions within the agreed scope will be completed as part of the engagement.",
      "Requests outside scope or after acceptance may be treated as new work.",
    ],
  },
  {
    id: 6,
    title: "Intellectual Property",
    details:
      "Clients retain ownership of all final deliverables upon full payment. We may showcase work in our portfolio unless a separate NDA is in place.",
    list: [],
  },
];
