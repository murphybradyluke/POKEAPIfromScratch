import { Cache } from "./pokecache.js";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

describe("Cache", () => {
  let cache: Cache;

  beforeEach(() => {
    vi.useFakeTimers();
    cache = new Cache(1000);
  });

  afterEach(() => {
    cache.stopReapLoop();
    vi.useRealTimers();
  });

  test("returns a value that was added", () => {
    cache.add("key", "value");
    expect(cache.get("key")).toBe("value");
  });
  test("returns undefined for a missing key", () => {
    expect(cache.get("nope")).toBeUndefined();
  });
  test("adding an existing key replaces the previous value", () => {
    cache.add("key", "oldvalue");
    cache.add("key", "newvalue");
    expect(cache.get("key")).toBe("newvalue");
  });
  test("enter disappears after the interval", () => {
    cache.add("key", "value");
    vi.advanceTimersByTime(2000);
    expect(cache.get("key")).toBe(undefined);
  });
});
