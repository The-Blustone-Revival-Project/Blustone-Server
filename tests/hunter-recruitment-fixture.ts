import assert from "node:assert/strict";
import crypto from "node:crypto";
import { canonicalRecruitRank, recruitableIdsByRank } from "../src/hunter-catalogue.js";

/** Provide the two random samples for one real paid single draw. */
export async function withPaidHunter<T>(refId: string, action: () => T | Promise<T>): Promise<T> {
  const rank = canonicalRecruitRank(refId);
  assert.ok(rank && rank >= 1 && rank <= 4, "fixture must name a canonical recruit");
  const roster = recruitableIdsByRank(rank);
  const index = roster.indexOf(refId);
  assert.ok(index >= 0, "fixture Hunter must be in the ordinary paid pool");
  const range = 0x100000000;
  const samples = [[0.3, 0.75, 0.95, 0.995][rank - 1], (index + 0.5) / roster.length];
  const original = crypto.randomInt;
  crypto.randomInt = ((...args: unknown[]) => {
    if (args.length !== 1 || args[0] !== range) return Reflect.apply(original, crypto, args);
    const sample = samples.shift();
    assert.ok(sample !== undefined, "expected exactly one paid draw");
    return Math.floor(sample * range);
  }) as typeof original;
  try {
    const result = await action();
    assert.equal(samples.length, 0, "the paid handler used both the grade and Hunter sample");
    return result;
  } finally {
    crypto.randomInt = original;
  }
}
