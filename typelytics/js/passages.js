/**
 * Curated typing passages organized by difficulty, plus dynamic
 * tricky-letter drill generation for focused error practice.
 */

export const PASSAGES = {
  easy: [
    {
      id: "easy-morning-focus",
      title: "Morning Desk Routine",
      text: "A quiet desk makes it simple to start the day with clear focus. Keep your wrists relaxed, let your fingers rest lightly on the home row, and look ahead at the next word. Speed grows naturally when each keystroke feels calm and steady. Take one smooth breath, keep your eyes on the line, and let rhythm guide every tap across the board."
    },
    {
      id: "easy-ocean-walk",
      title: "Along the Coastline",
      text: "Warm light spread across the harbor as small boats drifted out past the stone pier. People walked along the wooden path with coffee cups in hand while sea birds glided above the calm waves. Every morning felt fresh near the water, as if the tide washed away yesterday and left room for simple plans and unhurried work."
    },
    {
      id: "easy-library-notes",
      title: "The Quiet Reading Room",
      text: "Inside the tall brick library, sunlight fell across wide oak tables and neat rows of green lamps. Students turned pages slowly, wrote short notes in fresh ink, and traded quiet smiles across the aisle. Good study habits are built one small session at a time, turning daily practice into skill that stays with you for years."
    },
    {
      id: "easy-park-rain",
      title: "After the Summer Rain",
      text: "Dark clouds rolled past the hills and left cool drops clinging to every bright green leaf. Children stepped outside to test the shallow puddles while bikes rolled smoothly down the clean lane. Soon the wind carried the smell of pine and warm earth, and the whole town seemed ready to move again under an open sky."
    }
  ],
  medium: [
    {
      id: "med-deliberate-practice",
      title: "Deliberate Skill Building",
      text: "Typing faster rarely comes from rushing blindly through familiar words. Real improvement begins when you notice which transitions slow your hands down, such as awkward reaches to the top row or common pairs like th, qu, and ch. By slowing down just enough to eliminate sloppy errors, your muscle memory locks in cleaner movement patterns that scale effortlessly."
    },
    {
      id: "med-digital-craft",
      title: "Craftsmanship in Software",
      text: "Great interfaces feel effortless because dozens of small details work together quietly behind the scenes. Clear contrast helps the eye settle immediately, predictable spacing reduces mental friction, and responsive feedback confirms every action without distracting the user. When design respects attention, people spend less energy navigating tools and more energy creating."
    },
    {
      id: "med-astronomy-signal",
      title: "Listening to Deep Space",
      text: "High in the arid desert plateau, arrays of silver dishes tilt in unison toward faint radio whispers from distant galaxies. Each signal travels across millions of light-years before reaching sensitive receivers cooled near absolute zero. Engineers filter out terrestrial noise, turning subtle ripples of energy into detailed maps of cosmic structure and star birth."
    },
    {
      id: "med-urban-transit",
      title: "Rhythm of City Transit",
      text: "Every morning before sunrise, dispatch centers coordinate hundreds of trains, buses, and signal junctions across sprawling metro networks. Sensors measure platform crowds while scheduling algorithms adjust headways within seconds of a delay. Smooth urban mobility depends on thousands of quiet calculations happening long before commuters step onto the platform."
    }
  ],
  hard: [
    {
      id: "hard-cryptography",
      title: "Zero-Knowledge Proofs",
      text: "Modern cryptographic protocols allow one party to verify a mathematical statement without revealing the underlying secret itself. Through polynomial commitments, elliptic-curve pairings, and carefully bounded randomness, verifiers achieve near-certain confidence in milliseconds. These mechanisms power privacy-preserving identity systems, auditable ledgers, and verifiable cloud computations at global scale."
    },
    {
      id: "hard-typography",
      title: "Anatomy of Geometric Type",
      text: "Balanced geometric typefaces rely on subtle optical corrections rather than rigid mathematical symmetry. Horizontal strokes are drawn slightly thinner than vertical stems, curved bowls overshoot baseline guides by a fraction of an em, and counters open generously so small-size legibility survives high-DPI rendering. Without these quiet adjustments, letters appear stiff, uneven, or visually cramped."
    },
    {
      id: "hard-neuroplasticity",
      title: "Motor Memory & Myelin",
      text: "Whenever a musician or typist repeats a precise finger sequence, specialized glial cells wrap active neural pathways in thicker layers of insulating myelin. That structural adaptation increases signal velocity and synchronizes timing across motor cortex circuits. Ironically, practicing inaccurately reinforces sloppy pathways just as efficiently—which is why mindful error correction accelerates mastery."
    },
    {
      id: "hard-climate-models",
      title: "Coupled Atmospheric Grids",
      text: "Simulating planetary weather requires partitioning oceans, ice sheets, and turbulent tropospheric layers into millions of three-dimensional grid cells. Supercomputers advance thermodynamic equations across short time-steps while exchanging boundary fluxes between adjacent domains. Small sub-grid uncertainties—like cloud microphysics or aerosol scattering—compound rapidly, demanding ensemble forecasts rather than single deterministic runs."
    }
  ]
};

/**
 * Curated sentences grouped by key/letter focus so tricky-letter drills
 * feel natural, meaningful, and genuinely exercise those exact characters.
 */
const LETTER_DRILL_SENTENCES = {
  a: "Always arrange balanced tasks ahead, as steady pacing anchors accuracy.",
  b: "Bright beams bounced broadly behind blue brick buildings by the bay.",
  c: "Clear cadence creates consistent accuracy across complex code blocks.",
  d: "Dedicated practice builds steady speed and reduces sudden middle-row drops.",
  e: "Every deliberate keystroke elevates speed when eyes stay serene and steady.",
  f: "Fast fingers find firm footing from focused, frustration-free form.",
  g: "Gentle grip and good timing guide glowing progress across long segments.",
  h: "High rhythm holds through shifting phrases when hands hover honestly.",
  i: "Intense precision inspires immediate improvement inside difficult intervals.",
  j: "Justify joyful journeys by jumping briskly across jagged junctions.",
  k: "Keen keystrokes unlock quick skill stacks without awkward knuckling.",
  l: "Lightly lifted palms let nimble limbs glide along level letter lines.",
  m: "Measured momentum makes minimal mistakes more manageable every minute.",
  n: "Nimble neural connections strengthen naturally near clean cadence zones.",
  o: "Optimal posture opens smooth motion onto outer rows without overreach.",
  p: "Patient practice polishes problematic pairs, preventing sloppy slips.",
  q: "Quietly question quirky sequences until quick quarters feel quite equal.",
  r: "Reliable rhythm requires relaxed wrists rather than rigid rushing.",
  s: "Smooth shifts sustain steady speed across tricky consonant clusters.",
  t: "Targeted training turns tight transitions into effortless touch typing.",
  u: "Unforced motion unlocks fluent output under urgent countdowns.",
  v: "Vivid visual feedback validates every subtle velocity improvement.",
  w: "Warm wrists weave cleanly between wide vowels and swift words.",
  x: "Exact execution fixes mixed-up index reaches during complex text.",
  y: "Yearly mastery yields easily when daily typing stays steady and keen.",
  z: "Zero-error zones maximize blazing cadence across tricky zigzag keys."
};

/**
 * Generates a custom passage prioritizing the learner's mistyped letters.
 * @param {string[]} letters - Ranked list of mistyped letters (lowercase a-z)
 * @returns {{ id: string, title: string, text: string, targetLetters: string[] }}
 */
export function buildTrickyLettersPassage(letters = []) {
  const clean = [...new Set(
    letters
      .map((ch) => String(ch).toLowerCase())
      .filter((ch) => /^[a-z]$/.test(ch))
  )];

  const targetLetters = clean.length > 0 ? clean.slice(0, 5) : ["e", "t", "r", "s", "a"];
  const selectedSentences = [];

  for (const letter of targetLetters) {
    if (LETTER_DRILL_SENTENCES[letter]) {
      selectedSentences.push(LETTER_DRILL_SENTENCES[letter]);
    }
  }

  // Repeat or supplement if fewer than 3 sentences so the drill has good length
  const fallbackOrder = ["e", "t", "a", "r", "s", "n"];
  for (const letter of fallbackOrder) {
    if (selectedSentences.length >= 4) break;
    const candidate = LETTER_DRILL_SENTENCES[letter];
    if (candidate && !selectedSentences.includes(candidate)) {
      selectedSentences.push(candidate);
    }
  }

  const label = targetLetters.map((l) => l.toUpperCase()).join(", ");
  return {
    id: `tricky-${targetLetters.join("")}`,
    title: `Focused Drill: ${label}`,
    text: selectedSentences.join(" "),
    targetLetters
  };
}

export function getPassagesByDifficulty(difficulty) {
  return PASSAGES[difficulty] || PASSAGES.medium;
}
