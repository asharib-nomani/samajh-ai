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
    status: "coming-soon",
    content: null,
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
