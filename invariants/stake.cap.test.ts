import assert from "node:assert/strict";
import test from "node:test";
import { applyStakeCredit, emptyState, planAutoStake } from "./stake.ts";

const DAPP = "pxrngdapp";

test("one paid credit does not shrink a need of 2, and 33 is refused", () => {
  const partial = { ...emptyState(DAPP), freeCredits: 0, paidCredits: 1 };
  const plan = planAutoStake(partial, { need: 2 });
  assert.equal(plan.ok, true);
  if (plan.ok) assert.equal(plan.needStake, 2n);

  const top = planAutoStake(emptyState(DAPP), { need: 32 });
  assert.equal(top.ok, true);
  if (top.ok) assert.equal(top.needStake, 32n);

  const over = planAutoStake(emptyState(DAPP), { need: 33 });
  assert.equal(over.ok, false);
  if (!over.ok) assert.equal(over.reason, "bad_amount");
});

test("two credits on top of 999999 stop at 1000000", () => {
  const state = { ...emptyState(DAPP), freeCredits: 999_999 };
  const next = applyStakeCredit(state, 2n);
  assert.equal(next.freeCredits, 1_000_000);
  assert.equal(next.staked, 2n);
});
