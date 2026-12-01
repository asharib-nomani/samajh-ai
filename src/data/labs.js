/**
 * Samajh AI lab catalogue: the single source of truth for every lab.
 *
 * To add a lab:
 *   1. Add one entry below.
 *   2. When it is ready, set status: "live", fill in `content`,
 *      and add the simulation module at src/labs/<id>.js (copy src/labs/_template.js).
 * The build fails with a clear message if a live lab is missing its content or module.
 */

/** Category order on the All Labs page. */
export const categories = ["Mechanics", "Waves", "Optics"];

/**
 * Shape of `content` for a live lab (null while the lab is coming soon):
 * {
 *   headline: "Throw things. Learn",   // H1 text before the highlighted word
 *   badge: "physics.",                 // highlighted word on the yellow block
 *   promise: "One-line subtitle.",
 *   cta: "Start launching",            // hero button label, scrolls to the simulation
 *   canvasLabel: "Projectile simulation", // accessible name for the canvas
 *   presets: [{ id: "two-angles", emoji: "🎯", title: "...", text: "..." }], // 4 experiments
 *   keyPoints: ["...", "..."],         // "What to remember"
 *   quiz: [{ q: "...", options: ["a", "b", "c", "d"], answer: 1, explain: "..." }],
 *   assumptions: "One line shown under the lab."
 * }
 */
export const labs = [
    {
    id: "projectile-motion",
    title: "Projectile Motion",
    category: "Mechanics",
    emoji: "🎯",
    description: "Launch a ball at any speed and angle and see why its path is a parabola.",
    status: "live",
    content: {
      headline: "Throw things. Learn",
      badge: "physics.",
      promise: "Aim the cannon, change the planet, hit the target, and watch exactly why the path is a parabola.",
      cta: "Start launching",
      canvasLabel: "Projectile motion simulation with a cannon launching a ball",
      presets: [
        { id: "two-angles", emoji: "🎯", title: "Same range, two angles", text: "Fire 30° and 60° back to back. Different paths, same landing spot." },
        { id: "planets", emoji: "🌌", title: "One shot, four planets", text: "Same speed and angle on Earth, Mars, the Moon, and Jupiter." },
        { id: "cliff", emoji: "🏔️", title: "Cliff launch", text: "Start 30 m up. The ball keeps flying after it passes the launch height." },
        { id: "air", emoji: "🌬️", title: "What air does", text: "Same shot with and without air resistance. Real range is shorter." },
      ],
      keyPoints: [
        "Horizontal and vertical motion are independent. Time is the only link between them.",
        "Horizontal: no force, so the velocity stays constant at vx = v cos θ.",
        "Vertical: constant downward acceleration g, so vy = v sin θ − gt.",
        "At the top, vy = 0 but vx is unchanged. Acceleration is still g.",
        "Range on level ground is R = v² sin 2θ / g. It is maximum at 45°.",
        "Mass does not appear in any equation. Heavy and light objects follow the same path. Air resistance shortens the range.",
      ],
      quiz: [
        {
          q: "At the very top of the path, which quantity is zero?",
          options: ["Speed", "Vertical velocity vy", "Horizontal velocity vx", "Acceleration"],
          answer: 1,
          explain: "At the top the ball stops moving up, so vy is zero. Its horizontal velocity and its acceleration are still there.",
        },
        {
          q: "If you double the launch speed (same angle, same ground), what happens to the range?",
          options: ["It doubles", "It becomes 4 times bigger", "It halves", "It stays the same"],
          answer: 1,
          explain: "Range is v² sin 2θ / g. Doubling v multiplies v² by 4, so the range becomes 4 times bigger.",
        },
        {
          q: "Which launch angle gives the longest range on level ground with no air?",
          options: ["30°", "45°", "60°", "90°"],
          answer: 1,
          explain: "Range is largest when sin 2θ equals 1, which happens at 45°. A ball shot straight up lands where it started.",
        },
      ],
      assumptions: "Flat ground and simple physics. The air resistance model is simplified to show the idea of drag.",
    },
  },
  {
    id: "torque",
    title: "Torque",
    category: "Mechanics",
    emoji: "🔧",
    description: "Push a lever at different distances and angles to feel how torque turns things.",
    status: "coming-soon",
    content: null,
  },
  {
    id: "rocket",
    title: "Rocket and Escape Velocity",
    category: "Mechanics",
    emoji: "🚀",
    description: "Fire a rocket from different planets and find the speed needed to escape for good.",
    status: "coming-soon",
    content: null,
  },
    {
    id: "pendulum",
    title: "Simple Pendulum",
    category: "Mechanics",
    emoji: "🕰️",
    description: "Change the length and gravity and time the swing.",
    status: "coming-soon",
    content: null,
  },
  {
    id: "wave-properties",
    title: "Properties of Waves",
    category: "Waves",
    emoji: "🌊",
    description: "Change frequency and amplitude and watch wavelength, speed and energy respond.",
    status: "coming-soon",
    content: null,
  },
  {
    id: "ray-optics",
    title: "Ray Optics",
    category: "Optics",
    emoji: "✨",
    description: "Trace light rays through mirrors and lenses and see where the image forms.",
    status: "coming-soon",
    content: null,
  },
];
