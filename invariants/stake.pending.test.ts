import assert from "node:assert/strict";
import test from "node:test";
import { additionalStake, emptyState, planAutoStake, stagePending } from "./stake.ts";

const DAPP = "pxrngdapp";

test("pending 2 of a need of 5 leaves 3 more; planAutoStake still says 5", () => {
  const state = stagePending(emptyState(DAPP), 2n);
  const more = additionalStake(state, 5);
  assert.equal(more.ok, true);
  if (!more.ok) return;
  assert.equal(more.alreadyPending, 2n);
  assert.equal(more.additional, 3n);
  const plan = planAutoStake(state, { need: 5 });
  assert.equal(plan.ok, true);
  if (plan.ok) {
    assert.equal(plan.needStake, 5n);
    assert.equal(plan.unsignedStake.sent, false);
  }
});
