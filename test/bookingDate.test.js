const test = require("node:test");
const assert = require("node:assert/strict");

const normalizeBookingDate = require("../utils/bookingDate");

test("accepts a calendar date", () => {
  assert.equal(normalizeBookingDate("2026-12-24"), "2026-12-24");
});

test("normalizes an ISO timestamp to its stated calendar date", () => {
  assert.equal(
    normalizeBookingDate("2026-12-24T15:30:00.000Z"),
    "2026-12-24"
  );
});

test("rejects invalid dates and malformed timestamps", () => {
  assert.equal(normalizeBookingDate("2026-02-30"), null);
  assert.equal(normalizeBookingDate("2026-12-24T25:00:00Z"), null);
  assert.equal(normalizeBookingDate(20261224), null);
});
