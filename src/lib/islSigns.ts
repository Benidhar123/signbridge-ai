/**
 * ISL (Indian Sign Language) — Accurate hand SVG illustrations.
 *
 * Each sign is drawn as a precise inline SVG using anatomically correct
 * hand geometry: explicit finger segments (proximal / medial / distal phalanges),
 * knuckle joints, thumb saddle joint, and palm outline.
 *
 * Handshape taxonomy used (matches ISL / ASL overlap):
 *   OPEN-B  – all 5 fingers extended, palm flat
 *   FLAT-B  – fingers together, thumb tucked
 *   A-FIST  – all fingers curled, thumb rests on side
 *   S-FIST  – all fingers curled, thumb over fingers
 *   C-SHAPE – curved open hand (like holding a ball)
 *   O-SHAPE – all fingertips touch thumb
 *   F-SHAPE – index+thumb circle, other 3 extended
 *   H-SHAPE – index+middle extended side-by-side
 *   V-SHAPE – index+middle extended in a V
 *   W-SHAPE – index+middle+ring extended
 *   L-SHAPE – index up, thumb out 90°
 *   D-SHAPE – index up, other fingers curl to touch thumb
 *   Y-SHAPE – thumb out + pinky out
 *   ILY     – index + pinky + thumb out (I Love You)
 *   POINT   – index only extended, pointing
 */

export interface ISLSign {
  label: string;
  category: string;
  description: string;
  steps: string[];
  confidence: number;
  /** SVG string for primary hand position (right hand, palm forward) */
  svgPath: string;
  /** Optional second hand SVG for two-hand signs */
  svgPath2?: string;
  /** Named handshape used (for reference) */
  handshape: string;
  position: string;
  movement: string;
}

// ─── Core hand SVG builder ────────────────────────────────────────────────────
// We draw a canonical 120×140 hand with explicit segment geometry.
// Each finger has 3 segments. Values 0–1 control curl of each segment.

type FingerConfig = {
  /** 0 = fully extended, 1 = fully curled */
  curl: number;
  /** lateral spread from neutral, degrees */
  spread?: number;
};

type HandConfig = {
  thumb: { curl: number; abduct: number }; // abduct = how far thumb sticks out
  index:  FingerConfig;
  middle: FingerConfig;
  ring:   FingerConfig;
  pinky:  FingerConfig;
  /** wrist rotation in degrees */
  rotation?: number;
  /** overall scale 0.5–1.5 */
  scale?: number;
  label?: string;
  tint?: string; // accent colour for fingertip dots
};

function seg(
  x0: number, y0: number,
  len: number, angle: number,
  curl: number, // 0 = straight, 1 = 90°
  width: number,
  fill: string,
  stroke: string,
): { svg: string; endX: number; endY: number } {
  const bendAngle = curl * 85 * (Math.PI / 180);
  // Control point for cubic bezier
  const cpx = x0 + Math.cos(angle + bendAngle * 0.5) * len * 0.6;
  const cpy = y0 - Math.sin(angle + bendAngle * 0.5) * len * 0.6;
  const endX = x0 + Math.cos(angle + bendAngle) * len;
  const endY = y0 - Math.sin(angle + bendAngle) * len;
  // Perpendicular direction
  const perpA = angle + Math.PI / 2;
  const hw = width / 2;
  // 4-point outline
  const lx0 = x0 + Math.cos(perpA) * hw;
  const ly0 = y0 - Math.sin(perpA) * hw;
  const rx0 = x0 - Math.cos(perpA) * hw;
  const ry0 = y0 + Math.sin(perpA) * hw;
  const lxE = endX + Math.cos(perpA) * (hw * 0.7);
  const lyE = endY - Math.sin(perpA) * (hw * 0.7);
  const rxE = endX - Math.cos(perpA) * (hw * 0.7);
  const ryE = endY + Math.sin(perpA) * (hw * 0.7);
  const svg = `<path d="M${lx0.toFixed(1)},${ly0.toFixed(1)} C${cpx.toFixed(1)},${(cpy - Math.sin(perpA) * hw).toFixed(1)} ${cpx.toFixed(1)},${(cpy - Math.sin(perpA) * hw).toFixed(1)} ${lxE.toFixed(1)},${lyE.toFixed(1)} L${rxE.toFixed(1)},${ryE.toFixed(1)} C${cpx.toFixed(1)},${(cpy + Math.sin(perpA) * hw).toFixed(1)} ${cpx.toFixed(1)},${(cpy + Math.sin(perpA) * hw).toFixed(1)} ${rx0.toFixed(1)},${ry0.toFixed(1)} Z" fill="${fill}" stroke="${stroke}" stroke-width="0.8"/>`;
  return { svg, endX, endY };
}

function buildHand(cfg: HandConfig): string {
  const W = 120, H = 140;
  const cx = 60, palmTop = 85, palmBot = 118;
  const skin    = cfg.tint ?? "#f5c98a";
  const skinDk  = "#d4975e";
  const skinLt  = "#fde8c0";
  const outline = "#b07030";
  const rot     = cfg.rotation ?? 0;

  const parts: string[] = [];

  // ── Palm ─────────────────────────────────────────────────────────────────
  parts.push(`<ellipse cx="${cx}" cy="${(palmTop + palmBot) / 2}" rx="28" ry="18" fill="${skin}" stroke="${outline}" stroke-width="1"/>`);
  parts.push(`<rect x="32" y="${palmTop}" width="56" height="33" rx="8" fill="${skin}" stroke="${outline}" stroke-width="1"/>`);

  // ── Finger base positions (from knuckle row) ─────────────────────────────
  // knuckle row y = palmTop, spread across x
  const knuckles = [
    { x: cx - 18, angle: Math.PI * 0.5 + 0.12, name: "index",  spreadDeg: cfg.index.spread  ?? 0 },
    { x: cx - 6,  angle: Math.PI * 0.5 + 0.03, name: "middle", spreadDeg: cfg.middle.spread ?? 0 },
    { x: cx + 6,  angle: Math.PI * 0.5 - 0.03, name: "ring",   spreadDeg: cfg.ring.spread   ?? 0 },
    { x: cx + 18, angle: Math.PI * 0.5 - 0.12, name: "pinky",  spreadDeg: cfg.pinky.spread  ?? 0 },
  ];
  const curlMap: Record<string, number> = {
    index:  cfg.index.curl,
    middle: cfg.middle.curl,
    ring:   cfg.ring.curl,
    pinky:  cfg.pinky.curl,
  };
  const segLens: Record<string, [number, number, number]> = {
    index:  [18, 14, 10],
    middle: [19, 15, 11],
    ring:   [17, 13, 10],
    pinky:  [13, 10,  8],
  };

  for (const k of knuckles) {
    const curl = curlMap[k.name];
    const spreadRad = (k.spreadDeg * Math.PI) / 180;
    const baseAngle = k.angle + spreadRad;
    const [l1, l2, l3] = segLens[k.name];
    const w1 = 9, w2 = 8, w3 = 7;

    const s1 = seg(k.x, palmTop, l1, baseAngle, curl * 0.3, w1, skin, outline);
    const s2 = seg(s1.endX, s1.endY, l2, baseAngle - curl * 0.4, curl * 0.5, w2, skin, outline);
    const s3 = seg(s2.endX, s2.endY, l3, baseAngle - curl * 0.9, curl * 0.4, w3, skinLt, outline);

    parts.push(s1.svg, s2.svg, s3.svg);
    // fingertip circle
    if (curl < 0.4) {
      parts.push(`<circle cx="${s3.endX.toFixed(1)}" cy="${s3.endY.toFixed(1)}" r="4.5" fill="${skinLt}" stroke="${outline}" stroke-width="0.8"/>`);
    }
  }

  // ── Thumb ─────────────────────────────────────────────────────────────────
  // Thumb starts from the side of the palm
  const thumbAbduct = cfg.thumb.abduct; // 0 = tucked in, 1 = fully abducted (out to side)
  const thumbBaseX  = cx - 28 + thumbAbduct * 8;
  const thumbBaseY  = palmTop + 10;
  const thumbAngle  = Math.PI * (0.7 + thumbAbduct * 0.25); // goes left and up as it abducts
  const thumbCurl   = cfg.thumb.curl;

  const ts1 = seg(thumbBaseX, thumbBaseY, 16, thumbAngle, thumbCurl * 0.3, 11, skin, outline);
  const ts2 = seg(ts1.endX, ts1.endY,    13, thumbAngle + thumbCurl * 0.5, thumbCurl * 0.5, 9, skinLt, outline);
  parts.push(ts1.svg, ts2.svg);
  if (thumbCurl < 0.4) {
    parts.push(`<circle cx="${ts2.endX.toFixed(1)}" cy="${ts2.endY.toFixed(1)}" r="5" fill="${skinLt}" stroke="${outline}" stroke-width="0.8"/>`);
  }

  // ── Wrist ─────────────────────────────────────────────────────────────────
  parts.push(`<rect x="36" y="${palmBot}" width="48" height="18" rx="6" fill="${skinDk}" stroke="${outline}" stroke-width="1"/>`);
  parts.push(`<line x1="36" y1="${palmBot + 5}" x2="84" y2="${palmBot + 5}" stroke="${outline}" stroke-width="0.5" opacity="0.4"/>`);

  // ── Joint dots (knuckles) ────────────────────────────────────────────────
  for (const k of knuckles) {
    parts.push(`<circle cx="${k.x}" cy="${palmTop}" r="3" fill="${skinDk}" opacity="0.5"/>`);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="transform:rotate(${rot}deg)">
  ${parts.join("\n  ")}
</svg>`;
}

// ─── Predefined handshape configs ─────────────────────────────────────────────

const SHAPES: Record<string, HandConfig> = {
  // B-flat: all 4 fingers extended, together; thumb tucked
  "FLAT-B": {
    thumb:  { curl: 0.9, abduct: 0 },
    index:  { curl: 0 },
    middle: { curl: 0 },
    ring:   { curl: 0 },
    pinky:  { curl: 0 },
  },
  // Open-B: all fingers extended + spread
  "OPEN-B": {
    thumb:  { curl: 0.1, abduct: 0.9 },
    index:  { curl: 0, spread: 8 },
    middle: { curl: 0, spread: 3 },
    ring:   { curl: 0, spread: -3 },
    pinky:  { curl: 0, spread: -8 },
  },
  // A-fist: all fingers tightly curled, thumb on side
  "A-FIST": {
    thumb:  { curl: 0.3, abduct: 0.2 },
    index:  { curl: 1 },
    middle: { curl: 1 },
    ring:   { curl: 1 },
    pinky:  { curl: 1 },
  },
  // S-fist: all fingers curled with thumb over index
  "S-FIST": {
    thumb:  { curl: 0.7, abduct: 0 },
    index:  { curl: 1 },
    middle: { curl: 1 },
    ring:   { curl: 1 },
    pinky:  { curl: 1 },
  },
  // C-shape
  "C-SHAPE": {
    thumb:  { curl: 0.4, abduct: 0.7 },
    index:  { curl: 0.5 },
    middle: { curl: 0.5 },
    ring:   { curl: 0.5 },
    pinky:  { curl: 0.5 },
  },
  // O-shape: fingertips pinch to thumb
  "O-SHAPE": {
    thumb:  { curl: 0.6, abduct: 0.4 },
    index:  { curl: 0.8 },
    middle: { curl: 0.8 },
    ring:   { curl: 0.85 },
    pinky:  { curl: 0.85 },
  },
  // D-shape: index up, rest curl to thumb
  "D-SHAPE": {
    thumb:  { curl: 0.5, abduct: 0.5 },
    index:  { curl: 0 },
    middle: { curl: 0.9 },
    ring:   { curl: 0.9 },
    pinky:  { curl: 0.9 },
  },
  // F-shape: index+thumb form circle, rest extended
  "F-SHAPE": {
    thumb:  { curl: 0.6, abduct: 0.4 },
    index:  { curl: 0.85 },
    middle: { curl: 0 },
    ring:   { curl: 0 },
    pinky:  { curl: 0 },
  },
  // H-shape: index+middle extended side by side
  "H-SHAPE": {
    thumb:  { curl: 0.9, abduct: 0.1 },
    index:  { curl: 0 },
    middle: { curl: 0, spread: -4 },
    ring:   { curl: 1 },
    pinky:  { curl: 1 },
    rotation: -90,
  },
  // V/Peace: index+middle extended in V
  "V-SHAPE": {
    thumb:  { curl: 0.9, abduct: 0.1 },
    index:  { curl: 0, spread: 8 },
    middle: { curl: 0, spread: -8 },
    ring:   { curl: 1 },
    pinky:  { curl: 1 },
  },
  // W-shape: index+middle+ring extended
  "W-SHAPE": {
    thumb:  { curl: 0.9, abduct: 0.1 },
    index:  { curl: 0, spread: 8 },
    middle: { curl: 0 },
    ring:   { curl: 0, spread: -8 },
    pinky:  { curl: 1 },
  },
  // L-shape: index up, thumb out
  "L-SHAPE": {
    thumb:  { curl: 0, abduct: 1 },
    index:  { curl: 0 },
    middle: { curl: 1 },
    ring:   { curl: 1 },
    pinky:  { curl: 1 },
  },
  // Y-shape: thumb + pinky out
  "Y-SHAPE": {
    thumb:  { curl: 0, abduct: 1 },
    index:  { curl: 1 },
    middle: { curl: 1 },
    ring:   { curl: 1 },
    pinky:  { curl: 0 },
  },
  // ILY: index + pinky + thumb
  "ILY": {
    thumb:  { curl: 0, abduct: 1 },
    index:  { curl: 0 },
    middle: { curl: 1 },
    ring:   { curl: 1 },
    pinky:  { curl: 0 },
  },
  // POINT: index only
  "POINT": {
    thumb:  { curl: 0.7, abduct: 0.3 },
    index:  { curl: 0 },
    middle: { curl: 1 },
    ring:   { curl: 1 },
    pinky:  { curl: 1 },
  },
  // Scissors: index+middle crossed together
  "SCISSORS": {
    thumb:  { curl: 0.8, abduct: 0.1 },
    index:  { curl: 0 },
    middle: { curl: 0, spread: 4 },
    ring:   { curl: 1 },
    pinky:  { curl: 1 },
  },
};

// ─── ISL Sign Dictionary ──────────────────────────────────────────────────────

export const ISL_DICTIONARY: Record<string, ISLSign> = {
  HELLO: {
    label: "HELLO",
    category: "Greetings",
    confidence: 97,
    handshape: "FLAT-B",
    position: "Forehead level, palm facing outward",
    movement: "Move flat hand away from forehead in a saluting motion",
    description: "Flat B-hand salute near forehead. Palm faces outward. Move hand forward away from head.",
    steps: [
      "Bring right hand to forehead, fingers together",
      "Palm faces outward (away from you)",
      "Move hand forward in a smooth saluting arc",
    ],
    svgPath: buildHand({ ...SHAPES["FLAT-B"] }),
  },

  THANK_YOU: {
    label: "THANK YOU",
    category: "Courtesy",
    confidence: 96,
    handshape: "FLAT-B",
    position: "Chin, moving forward",
    movement: "Touch chin with fingertips, extend arm forward and slightly down",
    description: "Flat open hand touches chin then extends outward toward the person.",
    steps: [
      "Touch fingertips of flat right hand to chin",
      "Palm facing upward",
      "Extend arm forward and slightly downward",
    ],
    svgPath: buildHand({ ...SHAPES["FLAT-B"], rotation: -15 }),
    svgPath2: buildHand({ ...SHAPES["FLAT-B"], rotation: 0 }),
  },

  PLEASE: {
    label: "PLEASE",
    category: "Courtesy",
    confidence: 94,
    handshape: "OPEN-B",
    position: "Chest, circular motion",
    movement: "Rub flat open hand in a clockwise circle on chest",
    description: "Open hand placed flat on chest, palm inward. Rub in a circular motion.",
    steps: [
      "Open right hand, fingers spread",
      "Place palm flat on centre of chest",
      "Rub in a clockwise circle",
    ],
    svgPath: buildHand({ ...SHAPES["OPEN-B"], rotation: 15 }),
  },

  SORRY: {
    label: "SORRY",
    category: "Courtesy",
    confidence: 93,
    handshape: "A-FIST",
    position: "Chest, circular motion",
    movement: "A-hand fist rubs in a circle on chest",
    description: "Make A-hand (fist with thumb resting on side). Rub in a circle on chest.",
    steps: [
      "Curl all fingers into a fist (A-shape)",
      "Thumb rests on side of index finger",
      "Place on chest and rub in a clockwise circle",
    ],
    svgPath: buildHand({ ...SHAPES["A-FIST"] }),
  },

  HELP: {
    label: "HELP",
    category: "Emergency",
    confidence: 92,
    handshape: "A-FIST + OPEN-B",
    position: "Waist level, both hands",
    movement: "A-hand thumb-up sits on flat left palm; lift both upward",
    description: "Right A-hand (thumb up) rests on flat left palm. Lift both hands upward together.",
    steps: [
      "Make a fist with right hand, thumb pointing up",
      "Rest right fist on flat left palm",
      "Lift both hands upward together",
    ],
    svgPath: buildHand({ ...SHAPES["A-FIST"], thumb: { curl: 0, abduct: 0.5 } }),
    svgPath2: buildHand({ ...SHAPES["OPEN-B"], rotation: 5 }),
  },

  WATER: {
    label: "WATER",
    category: "Basic Needs",
    confidence: 91,
    handshape: "W-SHAPE",
    position: "Near chin / mouth",
    movement: "Tap index finger on chin twice",
    description: "W-handshape (index, middle, ring extended). Touch chin twice with index finger.",
    steps: [
      "Extend index, middle and ring fingers (W-shape)",
      "Fold pinky and thumb",
      "Tap index finger against chin twice",
    ],
    svgPath: buildHand({ ...SHAPES["W-SHAPE"] }),
  },

  YES: {
    label: "YES",
    category: "Basic",
    confidence: 99,
    handshape: "S-FIST",
    position: "Shoulder/cheek height",
    movement: "Nod the S-fist up and down twice",
    description: "S-hand fist at shoulder height. Nod it up and down like a head nodding.",
    steps: [
      "Curl all fingers into S-fist, thumb over fingers",
      "Hold at shoulder level",
      "Nod fist up and down twice",
    ],
    svgPath: buildHand({ ...SHAPES["S-FIST"] }),
  },

  NO: {
    label: "NO",
    category: "Basic",
    confidence: 98,
    handshape: "SCISSORS",
    position: "In front of body",
    movement: "Snap index+middle fingers closed to thumb twice",
    description: "Index, middle and thumb extended. Snap index and middle to thumb like scissors snapping shut.",
    steps: [
      "Extend index finger, middle finger and thumb",
      "Hold in front of body at chest height",
      "Snap index+middle together with thumb — twice",
    ],
    svgPath: buildHand({ ...SHAPES["SCISSORS"] }),
    svgPath2: buildHand({
      thumb:  { curl: 0.8, abduct: 0.1 },
      index:  { curl: 0.85 },
      middle: { curl: 0.85 },
      ring:   { curl: 1 },
      pinky:  { curl: 1 },
    }),
  },

  GOOD: {
    label: "GOOD",
    category: "Basic",
    confidence: 96,
    handshape: "FLAT-B",
    position: "Chin → forward",
    movement: "Touch chin, move hand forward and down to rest on left palm",
    description: "Flat hand touches chin then arcs forward and down onto the left open palm.",
    steps: [
      "Flat right hand at chin, fingertips touching chin",
      "Move hand forward and slightly downward",
      "Rest back of right hand on open left palm",
    ],
    svgPath: buildHand({ ...SHAPES["FLAT-B"], rotation: -20 }),
    svgPath2: buildHand({ ...SHAPES["FLAT-B"], rotation: 10 }),
  },

  LOVE: {
    label: "LOVE",
    category: "Emotions",
    confidence: 95,
    handshape: "S-FIST (crossed)",
    position: "Crossed over chest",
    movement: "Cross both fists over heart",
    description: "Both hands in S-fists, crossed over the heart — right wrist over left wrist.",
    steps: [
      "Make S-fists with both hands",
      "Cross right arm over left at the wrist",
      "Press crossed fists gently to chest",
    ],
    svgPath: buildHand({ ...SHAPES["S-FIST"], rotation: 15 }),
    svgPath2: buildHand({ ...SHAPES["S-FIST"], rotation: -15 }),
  },

  HOSPITAL: {
    label: "HOSPITAL",
    category: "Healthcare",
    confidence: 88,
    handshape: "H-SHAPE",
    position: "Opposite upper arm",
    movement: "Draw a + (cross / plus) on upper arm with H-hand",
    description: "H-hand (index + middle together, horizontal). Draw a plus sign (+) on upper arm.",
    steps: [
      "Extend index and middle fingers together and flat (H-shape)",
      "Bring hand to opposite (left) upper arm",
      "Draw a + symbol on the arm: one horizontal, one vertical stroke",
    ],
    svgPath: buildHand({ ...SHAPES["H-SHAPE"] }),
  },

  FAMILY: {
    label: "FAMILY",
    category: "People",
    confidence: 93,
    handshape: "F-SHAPE (both hands)",
    position: "In front of chest",
    movement: "F-hands with thumbs touching, arc outward in a circle",
    description: "F-handshapes on both hands. Start with thumbs touching, arc both hands outward in a circle.",
    steps: [
      "Form F-shape: index touches thumb, other 3 fingers extended",
      "Both hands together, thumbs touching in front of chest",
      "Arc both hands outward and around until pinkies meet",
    ],
    svgPath: buildHand({ ...SHAPES["F-SHAPE"] }),
    svgPath2: buildHand({ ...SHAPES["F-SHAPE"], rotation: 0 }),
  },

  FOOD: {
    label: "FOOD",
    category: "Basic Needs",
    confidence: 94,
    handshape: "O-SHAPE",
    position: "Near mouth / lips",
    movement: "Tap O-pinch to lips twice",
    description: "O-hand: all fingertips pinched to thumb. Tap to mouth twice.",
    steps: [
      "Pinch all fingertips together to touch thumb (O-shape)",
      "Bring hand to mouth level",
      "Tap fingertips to lips twice",
    ],
    svgPath: buildHand({ ...SHAPES["O-SHAPE"] }),
  },

  I: {
    label: "I / ME",
    category: "Pronouns",
    confidence: 99,
    handshape: "POINT",
    position: "Pointing at own chest",
    movement: "Single point toward chest",
    description: "Point with index finger toward your own chest.",
    steps: [
      "Extend index finger only (all other fingers curled)",
      "Point directly at your own chest",
      "Hold briefly",
    ],
    svgPath: buildHand({ ...SHAPES["POINT"] }),
  },

  YOU: {
    label: "YOU",
    category: "Pronouns",
    confidence: 99,
    handshape: "POINT",
    position: "Pointing toward other person",
    movement: "Point index finger at the person",
    description: "Point index finger directly at the person you are speaking to.",
    steps: [
      "Extend index finger only",
      "Point toward the other person",
      "Hold briefly",
    ],
    svgPath: buildHand({ ...SHAPES["POINT"], rotation: -10 }),
  },

  NAME: {
    label: "NAME",
    category: "Basic",
    confidence: 90,
    handshape: "H-SHAPE",
    position: "In front of body",
    movement: "Cross both H-hands, tap index fingers together twice",
    description: "Both hands in H-shape. Cross them and tap index fingers together twice.",
    steps: [
      "Form H-shape on both hands",
      "Cross hands so index fingers are over each other",
      "Tap together twice",
    ],
    svgPath: buildHand({ ...SHAPES["H-SHAPE"], rotation: 0 }),
    svgPath2: buildHand({ ...SHAPES["H-SHAPE"], rotation: 0 }),
  },

  UNDERSTAND: {
    label: "UNDERSTAND",
    category: "Communication",
    confidence: 88,
    handshape: "D-SHAPE",
    position: "Near temple / forehead",
    movement: "Flick index finger up from fist at temple",
    description: "S-fist at temple, then flick index finger up (like a lightbulb moment).",
    steps: [
      "Make S-fist near your temple",
      "Flick index finger upward and forward",
      "Hold extended index at forehead",
    ],
    svgPath: buildHand({ ...SHAPES["S-FIST"] }),
    svgPath2: buildHand({ ...SHAPES["D-SHAPE"] }),
  },
};

export const SIGN_SEQUENCE_DEMO = [
  "HELLO", "THANK_YOU", "PLEASE", "HELP", "WATER",
  "YES",   "NO",        "GOOD",   "FOOD", "LOVE",
];

/** Returns the ISL sign for a word */
export function getSign(word: string): ISLSign | undefined {
  const key = word.toUpperCase().replace(/[\s-]+/g, "_");
  return ISL_DICTIONARY[key];
}

// Re-export HandConfig type so SignDisplay can use it
export type { HandConfig };
