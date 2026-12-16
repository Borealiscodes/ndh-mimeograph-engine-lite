// src/deterministic_bridge.js
// Zero-dependency ESM · FP_OPS = 0 · 0 B cloud egress

const BANNED_PHRASES = [
  "i cannot provide legal advice",
  "as an ai",
  "consult a licensed attorney",
  "statistically likely",
  "presumably",
];

const CLAUSE_TEMPLATES = {
  // ARCHIVIST REGISTER (mode_bit = 0): Literal, zero interpolation
  0:  "[ARCHIVIST · PASS] Record verified consistent across active stalks (H^1 = 0). No discrepancy detected.",
  1:  "[ARCHIVIST · UNESTABLISHED] Primary statutory proof absent under DIR-402. Gap preserved verbatim; zero interpolation permitted.",
  2:  "[ARCHIVIST · H^1 ≠ 0] Cross-jurisdictional coboundary tension detected (DIR-409). Conflicting official entries retained side-by-side.",
  3:  "[ARCHIVIST · DETENTION HOLD] Administrative custody record contradicts statutory release criteria. Status: UNESTABLISHED.",
  4:  "[ARCHIVIST · MODERATE TENSION] Partial stalk divergence (0 < ||δ|| < 1.0). All source hashes preserved unmodified.",
  5:  "[ARCHIVIST · UNESTABLISHED] Moderate sheaf tension with missing corroborating record. Awaiting primary artifact.",
  6:  "[ARCHIVIST · H^1 ≠ 0] Moderate coboundary friction across agency filings. Contradiction logged without smoothing.",
  7:  "[ARCHIVIST · HOLD] Detention flag active with partial record divergence. Verbatim custody maintained.",
  8:  "[ARCHIVIST · HIGH RUPTURE] Severe topological obstruction (||δ|| >= 1.0). Institutional records fail to glue.",
  9:  "[ARCHIVIST · UNESTABLISHED] High sheaf rupture paired with unproduced agency records. Missing data marked UNESTABLISHED.",
  10: "[ARCHIVIST · H^1 ≠ 0 RUPTURE] Irreducible multi-jurisdictional contradiction (||δ|| >= 1.0). Witness statement preserved intact.",
  11: "[ARCHIVIST · CRITICAL HOLD] Severe coboundary rupture under active detention flag. Procedural reconciliation refused.",

  // SAMIZDAT REGISTER (mode_bit = 1): Deadpan bureaucratic mirror
  12: "[SAMIZDAT · FORM 00] Congratulations: all local bureaucracies agree on your paperwork today. Please retain this receipt for your next audit.",
  13: "[SAMIZDAT · DIR-402] Your lived experience has been placed on hold because it arrived without the pre-approved rubber stamp.",
  14: "[SAMIZDAT · DIR-409] Two agencies issued mutually impossible statements about your whereabouts; both have been certified as routine.",
  15: "[SAMIZDAT · DETENTION] Please remain patiently inside the administrative paradox until the committee finishes reviewing itself.",
  16: "[SAMIZDAT · TENSION] Minor clerical friction detected. Have you tried simplifying your trauma to fit a standard checkbox?",
  17: "[SAMIZDAT · MISSING] The document proving you asked for help cannot be processed until you submit the document you were denied.",
  18: "[SAMIZDAT · H^1 > 0] Notice of Procedural Harmony: The court transcript says voluntary; the docket says otherwise. Both are final.",
  19: "[SAMIZDAT · HOLD] Your emergency petition has been scheduled for review shortly after the emergency concludes.",
  20: "[SAMIZDAT · RUPTURE] The ledger has achieved maximum administrative symmetry: every agency denies jurisdiction simultaneously.",
  21: "[SAMIZDAT · UNESTABLISHED] Freedom of Information response: No records exist of the event that is currently detaining you.",
  22: "[SAMIZDAT · COBOUNDARY] Cross-border status: Too dangerous to release, too safe to protect. File in triplicate.",
  23: "[SAMIZDAT · TERMINAL] The committee investigated its own actions and found its conduct exemplary.",
};

export function fxSqrtQ16(xQ16) {
  if (xQ16 <= 0n) return 0n;
  let scaled = xQ16 << 16n;
  let op = scaled;
  let res = 0n;
  let one = 1n << 126n;
  while (one > op) one >>= 2n;
  while (one !== 0n) {
    if (op >= res + one) {
      op -= res + one;
      res = (res >> 1n) + one;
    } else {
      res >>= 1n;
    }
    one >>= 2n;
  }
  return res;
}

export function checkpointEvalU32(docFlags, directiveId) {
  const hasSworn = (docFlags & 0b0001) !== 0;
  const hasCorrob = (docFlags & 0b0010) !== 0;
  const hasConflict = (docFlags & 0b0100) !== 0;
  const hasDetention = (docFlags & 0b1000) !== 0;

  if (directiveId === 402) {
    if (hasConflict) return 2;
    if (!hasSworn && !hasCorrob) return 1;
    return 0;
  }
  if (directiveId === 409) {
    if (hasDetention && hasConflict) return 3;
    if (hasConflict) return 2;
    return 0;
  }
  return hasConflict ? 2 : 0;
}

export function runDeterministicSnapCircuit({
  coboundarySqQ16 = 0n,
  roundId = 1n,
  docFlags = 0,
  directiveId = 402,
  mode = "ARCHIVIST", // "ARCHIVIST" | "SAMIZDAT"
  witnessExcerpt = "",
}) {
  const normQ16 = fxSqrtQ16(BigInt(coboundarySqQ16));
  const tensionTier = normQ16 === 0n ? 0 : normQ16 < 65536n ? 1 : 2;
  const modeBit = mode === "SAMIZDAT" ? 1 : 0;
  const dirCode = checkpointEvalU32(docFlags, directiveId);
  const clauseId = modeBit * 12 + tensionTier * 4 + dirCode;

  const header = CLAUSE_TEMPLATES[clauseId] ?? CLAUSE_TEMPLATES[1];
  const sanitizedExcerpt = String(witnessExcerpt)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const output = sanitizedExcerpt
    ? `${header}\n> VERBATIM WITNESS ENTRY: "${sanitizedExcerpt}"`
    : header;

  // Deterministic lexical guard audit
  const lower = output.toLowerCase();
  for (const banned of BANNED_PHRASES) {
    if (lower.includes(banned)) {
      throw new Error(`LexicalGuardViolation: forbidden phrase "${banned}"`);
    }
  }

  return {
    advisory_only: true,
    authorizes_device_install: false,
    mode,
    clauseId,
    dirCode,
    normQ16: normQ16.toString(),
    roundId: roundId.toString(),
    text: output,
  };
}
