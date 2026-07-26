/**
 * Real ISL (Indian Sign Language) hand descriptions & multi-handshape data.
 * Each sign has:
 *   - label:       display name
 *   - hands:       array of SVG path descriptors for each hand position in the sign
 *   - description: plain-English finger placement description
 *   - steps:       movement steps
 *   - confidence:  demo recognition confidence %
 */

export interface ISLSign {
  label: string;
  /** Sequence of SVG-encoded hand shapes (base64 or inline path data) */
  hands: HandShape[];
  description: string;
  steps: string[];
  confidence: number;
  category: string;
}

export interface HandShape {
  /** Short name for this handshape position */
  name: string;
  /** Which hand: "right" | "left" | "both" */
  hand: "right" | "left" | "both";
  /** Finger states: 0=folded, 1=extended, 0.5=bent */
  fingers: {
    thumb: number;
    index: number;
    middle: number;
    ring: number;
    pinky: number;
  };
  /** Wrist rotation in degrees */
  rotation: number;
  /** Palm facing direction */
  palmFacing: "forward" | "back" | "left" | "right" | "up" | "down";
  /** Approximate position label */
  position: string;
}

/** Renders a hand SVG from a HandShape descriptor */
export function renderHandSVG(shape: HandShape, size = 80): string {
  const { fingers, rotation, palmFacing } = shape;

  const cx = size / 2;
  const cy = size / 2 + 8;
  const palmR = size * 0.22;

  // Finger base positions (relative to palm center)
  const fingerBases = [
    { x: cx - palmR * 0.85, y: cy - palmR * 0.3,  angle: -80 }, // thumb
    { x: cx - palmR * 0.45, y: cy - palmR,         angle: -90 }, // index
    { x: cx,                y: cy - palmR * 1.1,   angle: -90 }, // middle
    { x: cx + palmR * 0.45, y: cy - palmR,         angle: -90 }, // ring
    { x: cx + palmR * 0.85, y: cy - palmR * 0.7,   angle: -85 }, // pinky
  ];

  const fingerValues = [
    fingers.thumb, fingers.index, fingers.middle, fingers.ring, fingers.pinky,
  ];
  const fingerLengths = [palmR * 0.8, palmR * 1.1, palmR * 1.2, palmR * 1.1, palmR * 0.9];

  const palmColor   = palmFacing === "back" ? "#e8c8a0" : "#f5d9b5";
  const fingerColor = palmFacing === "back" ? "#d4a97a" : "#f5c987";
  const lineColor   = "#c8956a";

  let paths = "";

  // Draw each finger
  fingerBases.forEach((base, i) => {
    const ext = fingerValues[i];
    const len = fingerLengths[i] * (0.3 + ext * 0.7);
    const angle = (base.angle * Math.PI) / 180;
    const tipX = base.x + Math.sin(angle + (i - 2) * 0.12) * len;
    const tipY = base.y + Math.cos(angle + (i - 2) * 0.12) * len * -1;
    const bend = ext < 0.5 ? 0.6 : 1; // bent finger curves

    if (ext < 0.3) {
      // Fully folded — show knuckle bump
      paths += `<circle cx="${base.x}" cy="${base.y - palmR * 0.15}" r="${size * 0.045}" fill="${fingerColor}" stroke="${lineColor}" stroke-width="0.8"/>`;
    } else if (ext < 0.7) {
      // Bent
      const midX = base.x + (tipX - base.x) * 0.5 * bend;
      const midY = base.y + (tipY - base.y) * 0.5;
      paths += `<path d="M${base.x},${base.y} Q${midX},${midY - palmR * 0.2} ${tipX},${tipY}" fill="none" stroke="${fingerColor}" stroke-width="${size * 0.09}" stroke-linecap="round"/>`;
      paths += `<path d="M${base.x},${base.y} Q${midX},${midY - palmR * 0.2} ${tipX},${tipY}" fill="none" stroke="${lineColor}" stroke-width="${size * 0.03}" stroke-linecap="round" opacity="0.5"/>`;
    } else {
      // Extended
      paths += `<line x1="${base.x}" y1="${base.y}" x2="${tipX}" y2="${tipY}" stroke="${fingerColor}" stroke-width="${size * 0.1}" stroke-linecap="round"/>`;
      paths += `<line x1="${base.x}" y1="${base.y}" x2="${tipX}" y2="${tipY}" stroke="${lineColor}" stroke-width="${size * 0.03}" stroke-linecap="round" opacity="0.4"/>`;
      paths += `<circle cx="${tipX}" cy="${tipY}" r="${size * 0.055}" fill="${fingerColor}" stroke="${lineColor}" stroke-width="0.8"/>`;
    }
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(${rotation}deg)">
    <defs>
      <radialGradient id="palmGrad${size}" cx="40%" cy="40%">
        <stop offset="0%" stop-color="${palmColor}"/>
        <stop offset="100%" stop-color="${fingerColor}"/>
      </radialGradient>
    </defs>
    <!-- Palm -->
    <ellipse cx="${cx}" cy="${cy + palmR * 0.1}" rx="${palmR}" ry="${palmR * 1.1}" fill="url(#palmGrad${size})" stroke="${lineColor}" stroke-width="0.8"/>
    <!-- Fingers -->
    ${paths}
    <!-- Wrist -->
    <rect x="${cx - palmR * 0.7}" y="${cy + palmR * 0.9}" width="${palmR * 1.4}" height="${palmR * 0.5}" rx="4" fill="${fingerColor}" stroke="${lineColor}" stroke-width="0.6" opacity="0.8"/>
  </svg>`;
}

// ── ISL Sign Dictionary ────────────────────────────────────────────────────

export const ISL_DICTIONARY: Record<string, ISLSign> = {
  HELLO: {
    label: "HELLO",
    category: "Greetings",
    confidence: 97,
    description: "Flat B-hand near forehead, palm facing outward. Move hand away in a saluting motion.",
    steps: ["Raise flat hand to forehead level", "Palm faces outward", "Move hand away from head"],
    hands: [
      { name: "Salute", hand: "right", palmFacing: "forward", rotation: 0, position: "forehead",
        fingers: { thumb: 0, index: 1, middle: 1, ring: 1, pinky: 1 } },
    ],
  },
  THANK_YOU: {
    label: "THANK YOU",
    category: "Courtesy",
    confidence: 96,
    description: "Flat hand starts at chin, palm facing up. Move hand outward toward person.",
    steps: ["Place flat hand at chin", "Palm facing upward", "Extend arm forward and slightly down"],
    hands: [
      { name: "Chin touch", hand: "right", palmFacing: "up", rotation: -10, position: "chin",
        fingers: { thumb: 0.5, index: 1, middle: 1, ring: 1, pinky: 1 } },
      { name: "Forward", hand: "right", palmFacing: "up", rotation: 0, position: "forward",
        fingers: { thumb: 0.5, index: 1, middle: 1, ring: 1, pinky: 1 } },
    ],
  },
  PLEASE: {
    label: "PLEASE",
    category: "Courtesy",
    confidence: 94,
    description: "Open hand on chest, fingers spread. Rub in a circular motion.",
    steps: ["Place open hand on chest", "Spread fingers slightly", "Rub hand in clockwise circle"],
    hands: [
      { name: "Chest circle", hand: "right", palmFacing: "back", rotation: 0, position: "chest",
        fingers: { thumb: 1, index: 1, middle: 1, ring: 1, pinky: 1 } },
    ],
  },
  SORRY: {
    label: "SORRY",
    category: "Courtesy",
    confidence: 93,
    description: "A-hand fist on chest, move in a circular motion.",
    steps: ["Make an A-hand (fist with thumb up)", "Place on chest", "Rub in a clockwise circle"],
    hands: [
      { name: "A-fist circle", hand: "right", palmFacing: "back", rotation: 0, position: "chest",
        fingers: { thumb: 1, index: 0, middle: 0, ring: 0, pinky: 0 } },
    ],
  },
  HELP: {
    label: "HELP",
    category: "Emergency",
    confidence: 92,
    description: "A-hand (thumb up) rests on flat palm, lift both hands upward.",
    steps: ["Make fist with thumb up in right hand", "Rest it on open left palm", "Lift both hands upward together"],
    hands: [
      { name: "Thumb-up fist", hand: "right", palmFacing: "left", rotation: 0, position: "waist",
        fingers: { thumb: 1, index: 0, middle: 0, ring: 0, pinky: 0 } },
      { name: "Open palm base", hand: "left", palmFacing: "up", rotation: 0, position: "waist",
        fingers: { thumb: 0.5, index: 1, middle: 1, ring: 1, pinky: 1 } },
    ],
  },
  WATER: {
    label: "WATER",
    category: "Basic Needs",
    confidence: 91,
    description: "W-hand (3 fingers extended) near mouth, tap index finger on chin twice.",
    steps: ["Extend index, middle, ring fingers (W-shape)", "Bring hand to chin level", "Tap chin twice with index finger"],
    hands: [
      { name: "W-shape at chin", hand: "right", palmFacing: "left", rotation: 0, position: "chin",
        fingers: { thumb: 0, index: 1, middle: 1, ring: 1, pinky: 0 } },
    ],
  },
  YES: {
    label: "YES",
    category: "Basic",
    confidence: 99,
    description: "S-hand (fist) at shoulder height, nod the fist up and down.",
    steps: ["Make an S-hand fist", "Hold at shoulder/cheek level", "Nod fist up and down"],
    hands: [
      { name: "S-fist nod", hand: "right", palmFacing: "forward", rotation: 0, position: "cheek",
        fingers: { thumb: 0.5, index: 0, middle: 0, ring: 0, pinky: 0 } },
    ],
  },
  NO: {
    label: "NO",
    category: "Basic",
    confidence: 98,
    description: "Index and middle fingers extended, tap thumb to close them twice (like scissors).",
    steps: ["Extend index and middle fingers", "Bring thumb forward", "Snap fingers and thumb together twice"],
    hands: [
      { name: "Open scissors", hand: "right", palmFacing: "forward", rotation: 0, position: "front",
        fingers: { thumb: 1, index: 1, middle: 1, ring: 0, pinky: 0 } },
      { name: "Closed scissors", hand: "right", palmFacing: "forward", rotation: 0, position: "front",
        fingers: { thumb: 0, index: 0, middle: 0, ring: 0, pinky: 0 } },
    ],
  },
  LOVE: {
    label: "LOVE",
    category: "Emotions",
    confidence: 95,
    description: "Both arms crossed over chest (X-shape), both hands as fists.",
    steps: ["Make fists with both hands", "Cross arms over chest at wrist", "Press crossed arms gently to chest"],
    hands: [
      { name: "Right fist cross", hand: "right", palmFacing: "back", rotation: 15, position: "chest",
        fingers: { thumb: 0, index: 0, middle: 0, ring: 0, pinky: 0 } },
      { name: "Left fist cross", hand: "left", palmFacing: "back", rotation: -15, position: "chest",
        fingers: { thumb: 0, index: 0, middle: 0, ring: 0, pinky: 0 } },
    ],
  },
  HOSPITAL: {
    label: "HOSPITAL",
    category: "Healthcare",
    confidence: 88,
    description: "H-hand (index + middle extended together), draw a + cross on upper arm.",
    steps: ["Extend index and middle fingers together (H-shape)", "Bring to opposite upper arm", "Draw a + (cross) on the arm"],
    hands: [
      { name: "H-shape draw", hand: "right", palmFacing: "left", rotation: 0, position: "upper-arm",
        fingers: { thumb: 0, index: 1, middle: 1, ring: 0, pinky: 0 } },
    ],
  },
  FAMILY: {
    label: "FAMILY",
    category: "People",
    confidence: 93,
    description: "F-hands (finger-thumb circle) on both hands, thumbs touching, arc outward and meet.",
    steps: ["Make F-shape on both hands (thumb-index circle)", "Bring both hands together, thumbs touching", "Arc both hands outward in a circle until pinkies meet"],
    hands: [
      { name: "F-shape right", hand: "right", palmFacing: "forward", rotation: 0, position: "center",
        fingers: { thumb: 0.5, index: 0.5, middle: 1, ring: 1, pinky: 1 } },
      { name: "F-shape left", hand: "left", palmFacing: "forward", rotation: 0, position: "center",
        fingers: { thumb: 0.5, index: 0.5, middle: 1, ring: 1, pinky: 1 } },
    ],
  },
  GOOD: {
    label: "GOOD",
    category: "Basic",
    confidence: 96,
    description: "Flat hand at chin, palm inward. Move hand outward and down to rest on open palm.",
    steps: ["Flat open hand at chin, palm facing inward", "Move hand forward and slightly down", "Rest back of hand on open left palm"],
    hands: [
      { name: "Chin start", hand: "right", palmFacing: "back", rotation: 0, position: "chin",
        fingers: { thumb: 1, index: 1, middle: 1, ring: 1, pinky: 1 } },
      { name: "Palm rest", hand: "right", palmFacing: "down", rotation: 0, position: "forward-low",
        fingers: { thumb: 1, index: 1, middle: 1, ring: 1, pinky: 1 } },
    ],
  },
  FOOD: {
    label: "FOOD",
    category: "Basic Needs",
    confidence: 94,
    description: "Pinched O-hand (fingertips touching thumb), tap lips twice.",
    steps: ["Pinch all fingertips to thumb (O-shape)", "Bring hand to lips", "Tap lips twice"],
    hands: [
      { name: "O-pinch at lips", hand: "right", palmFacing: "back", rotation: 0, position: "lips",
        fingers: { thumb: 0.5, index: 0.5, middle: 0.5, ring: 0.5, pinky: 0.5 } },
    ],
  },
  I: {
    label: "I / ME",
    category: "Pronouns",
    confidence: 99,
    description: "Point index finger toward your own chest.",
    steps: ["Extend index finger only", "Point it toward your own chest", "Hold briefly"],
    hands: [
      { name: "Index to chest", hand: "right", palmFacing: "left", rotation: 0, position: "chest",
        fingers: { thumb: 0, index: 1, middle: 0, ring: 0, pinky: 0 } },
    ],
  },
  YOU: {
    label: "YOU",
    category: "Pronouns",
    confidence: 99,
    description: "Point index finger directly toward the person you are talking to.",
    steps: ["Extend index finger only", "Point toward the other person", "Hold briefly"],
    hands: [
      { name: "Index forward", hand: "right", palmFacing: "left", rotation: 0, position: "forward",
        fingers: { thumb: 0, index: 1, middle: 0, ring: 0, pinky: 0 } },
    ],
  },
};

export const SIGN_SEQUENCE_DEMO = [
  "HELLO", "THANK_YOU", "PLEASE", "HELP", "WATER", "YES", "NO", "GOOD", "FOOD", "LOVE",
];

/** Returns the ISL sign for a word (case-insensitive, underscore or space) */
export function getSign(word: string): ISLSign | undefined {
  const key = word.toUpperCase().replace(/\s+/g, "_");
  return ISL_DICTIONARY[key];
}
