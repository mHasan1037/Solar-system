export const planetData = [
  {
    name: "Mercury",
    texture: "/textures/mercury.jpg",
    size: 0.3,
    orbitRadius: 2,
    orbitSpeed: 0.02,
    rotationSpeed: 0.003,
    info: [
      "Mercury is the smallest planet and closest to the Sun.",
      "A year on Mercury lasts only 88 Earth days.",
      "Its surface temperature ranges from −180°C to 430°C.",
      "Mercury has almost no atmosphere to retain heat."
    ]
  },

  {
    name: "Venus",
    texture: "/textures/venus.jpg",
    size: 0.38,
    orbitRadius: 3,
    orbitSpeed: 0.015,
    rotationSpeed: 0.002,
    info: [
      "Venus is the hottest planet due to a runaway greenhouse effect.",
      "Its day is longer than its year.",
      "Venus rotates backward compared to most planets.",
      "It is sometimes called Earth's 'sister planet'."
    ]
  },

  {
    name: "Earth",
    texture: "/textures/earth.jpg",
    size: 0.4,
    orbitRadius: 4,
    orbitSpeed: 0.012,
    rotationSpeed: 0.004,
    info: [
      "Earth is the only known planet with life.",
      "70% of Earth's surface is covered by water.",
      "Earth has one natural satellite — the Moon.",
      "The atmosphere protects life from harmful radiation."
    ]
  },

  {
    name: "Mars",
    texture: "/textures/mars.jpg",
    size: 0.35,
    orbitRadius: 5,
    orbitSpeed: 0.01,
    rotationSpeed: 0.004,
    info: [
      "Mars is known as the Red Planet due to iron oxide dust.",
      "It has the largest volcano in the solar system — Olympus Mons.",
      "Mars has two small moons: Phobos and Deimos.",
      "Scientists believe ancient Mars once had flowing water."
    ]
  },

  {
    name: "Jupiter",
    texture: "/textures/jupiter.jpg",
    size: 0.8,
    orbitRadius: 7,
    orbitSpeed: 0.008,
    rotationSpeed: 0.04,
    info: [
      "Jupiter is the largest planet in the solar system.",
      "It has a massive storm called the Great Red Spot.",
      "Jupiter has at least 79 moons, including Ganymede — the largest moon.",
      "It is mainly composed of hydrogen and helium."
    ]
  },

  {
    name: "Saturn",
    texture: "/textures/saturn.jpg",
    size: 0.7,
    orbitRadius: 9,
    orbitSpeed: 0.006,
    rotationSpeed: 0.038,
    hasRing: true,
    ring: {
      innerRadius: 0.9,
      outerRadius: 1.4,
      texture: "/textures/saturn_ring.png"
    },
    info: [
      "Saturn is famous for its bright, complex ring system.",
      "It is mostly made of hydrogen and helium.",
      "Saturn has more than 80 known moons.",
      "Titan, Saturn’s moon, has rivers and lakes of liquid methane."
    ]
  },

  {
    name: "Uranus",
    texture: "/textures/uranus.jpg",
    size: 0.55,
    orbitRadius: 11,
    orbitSpeed: 0.004,
    rotationSpeed: 0.03,
    info: [
      "Uranus rotates on its side with a tilt of 98°.",
      "It is an ice giant made mostly of water, methane, and ammonia.",
      "Uranus has faint rings and more than 20 moons.",
      "Its blue color comes from methane absorbing red light."
    ]
  },

  {
    name: "Neptune",
    texture: "/textures/neptune.jpg",
    size: 0.53,
    orbitRadius: 13,
    orbitSpeed: 0.003,
    rotationSpeed: 0.032,
    info: [
      "Neptune is the farthest planet from the Sun.",
      "It has the strongest winds in the solar system—up to 2100 km/h.",
      "Neptune has a large moon called Triton.",
      "Its deep blue color comes from methane in the atmosphere."
    ]
  }
];
