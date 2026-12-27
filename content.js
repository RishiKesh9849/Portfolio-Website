const profile = {
  name: "Rishikesh",
  role: "Game Designer & Developer",
  intro:
    "I design levels, build gameplay systems, and turn ideas into playable worlds.",
  aboutHeading: "Curiosity for how games work. Passion for how they play.",
  about:
    "I'm a Game Designer and Developer with a particular interest in how players interact with spaces, mechanics and systems.",
  aboutDevelopment:
    "I enjoy exploring different layouts, imagining player journeys and experimenting with gameplay ideas. My development background allows me to turn those design decisions into playable experiences.",
  contactIntro:
    "Interested in collaborating or discussing game design and development opportunities?",
  skills: [
    "Game design",
    "Level design",
    "Unity",
    "C#",
    "Gameplay programming",
    "AI behaviour",
  ],
  resume:
    "https://drive.google.com/file/d/1oqmE_8Ne5d_y6SOeUKRMws-pa7iIl6EF/view?usp=sharing",
  email: "rishipathem123@gmail.com",
  socials: {
    GitHub: "https://github.com/RishiKesh9849",
    LinkedIn: "https://www.linkedin.com/in/pathem-rishikesh-36547931a/",
    "itch.io": "https://rishikesh-1.itch.io/",
  },
};

// Cards appear in this order. Use ["Design", "Development"] for a shared role.
// The media name matches the .jpg and .mp4 files in Assets.
const projects = [
  {
    title: "Owl Odyssey",
    media: "OwlOdyssey",
    categories: ["Design", "Development"],
    type: "2D Android platformer",
    contribution:
      "I contributed to both design and development on this 2D platformer, where players guide an owl through 50 forest levels.",
    links: {
      "View on Google Play":
        "https://play.google.com/store/apps/details?id=com.CreativeCanvas.GhostofPast&pcampaignid=web_share",
    },
  },
  {
    title: "Chaos Reborn",
    media: "ChaosReborn",
    categories: ["Design"],
    type: "Movement shooter",
    contribution:
      "I worked on game and level design for a fast-paced movement shooter.",
    links: {
      "Play demo": "https://rishikesh-1.itch.io/chaos-reborn",
      "Design documents":
        "https://drive.google.com/drive/folders/12gYtjBAZYrJHDFGAyEdxKezNFIAHEHhz?usp=sharing",
    },
  },
  {
    title: "Companion AI",
    media: "Companion",
    categories: ["Development"],
    type: "AI prototype",
    contribution:
      "I used a navigation mesh for pathfinding and state machines to control a companion’s behaviour.",
    links: {
      "View code":
        "https://github.com/RishiKesh9849/Thesis-Companion-Behaviour",
    },
  },
  {
    title: "3D Platformer",
    media: "3DPlatformer",
    categories: ["Development"],
    type: "First-person platformer",
    contribution:
      "I built a first-person platformer in two hours, focusing on movement and timing jumps between platforms.",
    links: { "View code": "https://github.com/RishiKesh9849/3D-Platformer" },
  },
  {
    title: "Eagle Sight",
    media: "EagleSight",
    categories: ["Development"],
    type: "Procedural generation",
    contribution:
      "I built this one-day prototype using procedural generation plugin to create the game world.",
    links: { "View code": "https://github.com/RishiKesh9849/Eagle_Sight" },
  },
  {
    title: "Angry Birds",
    media: "AngryBirds",
    categories: ["Development"],
    type: "Physics puzzle",
    contribution:
      "I recreated a single level to explore how launch angles and collisions affect a physics puzzle.",
    links: { "View code": "https://github.com/RishiKesh9849/Angry-Birds" },
  },
  {
    title: "Car Mechanics",
    media: "CarMovement",
    categories: ["Development"],
    type: "Vehicle prototype",
    contribution: "I implemented car movement in Unity using wheel colliders.",
    links: { "View code": "https://github.com/RishiKesh9849/Car-Movement" },
  },
  {
    title: "Flappy Bird",
    media: "FlappyBirds",
    categories: ["Development"],
    type: "Endless side-scroller",
    contribution:
      "I recreated the tap-to-fly gameplay of an endless side-scroller.",
    links: {
      "Play demo":
        "https://drive.google.com/file/d/1OXcnsfVLrobmHu-5Hcx4N9rLjcSiVtw9/view?usp=drive_link",
    },
  },
];
