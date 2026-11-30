import assert from 'node:assert/strict';
import { buildTradingSnapshot } from '../src/research.mjs';

(async () => {
  // Use a minimal snapshot request to avoid external API calls that may be rate‑limited.
  const snapshot = await buildTradingSnapshot({
    assets: ['BTC'],
    includeMicrostructure: false,
    captureMs: 6000
  });

  // Verify the operational risk gate exists and has the expected default status.
  assert.ok(snapshot.operational_risk_gate, 'operational_risk_gate field missing');
  assert.equal(snapshot.operational_risk_gate.status, 'NOT_RELEVANT');
  assert.equal(snapshot.operational_risk_gate.reason, 'No operational risk data source integrated');

  console.log('Operational risk gate self‑test passed');
})();