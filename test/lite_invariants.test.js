import test from "node:test";
import assert from "node:assert/strict";
import { runDeterministicSnapCircuit } from "../src/deterministic_bridge.js";

test("BM-LITE-01: Archivist mode enforces UNESTABLISHED on missing proof (DIR-402)", () => {
  const res = runDeterministicSnapCircuit({
    coboundarySqQ16: 0n,
    docFlags: 0b0000, // neither sworn statement nor corroboration
    directiveId: 402,
    mode: "ARCHIVIST",
  });
  assert.equal(res.dirCode, 1);
  assert.match(res.text, /UNESTABLISHED/);
  assert.equal(res.advisory_only, true);
  assert.equal(res.authorizes_device_install, false);
});

test("BM-LITE-02: High sheaf rupture (H^1 != 0) preserves witness excerpt verbatim with XSS escaping", () => {
  const res = runDeterministicSnapCircuit({
    coboundarySqQ16: 65536n * 65536n, // norm = 1.0 in Q16.16
    docFlags: 0b1100, // detention + conflict
    directiveId: 409,
    mode: "ARCHIVIST",
    witnessExcerpt: "Plea entered under duress <script>alert(1)</script>",
  });
  assert.equal(res.dirCode, 3);
  assert.ok(!res.text.includes("<script>"));
  assert.ok(res.text.includes("&lt;script&gt;"));
});

test("BM-LITE-03: Samizdat register routes to bureaucratic mirror without altering state", () => {
  const res = runDeterministicSnapCircuit({
    coboundarySqQ16: 65536n * 65536n,
    docFlags: 0b0100,
    directiveId: 409,
    mode: "SAMIZDAT",
  });
  assert.equal(res.clauseId, 22);
  assert.match(res.text, /SAMIZDAT · COBOUNDARY/);
});
