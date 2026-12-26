import { Cache } from "./pokecache.js";
import { describe, expect, test } from "vitest";

describe("Cache", () => {
  test("returns a value that was added", () => {
    const cache = new Cache();
    cache.add("key", "value");
    expect(cache.get("key")).toBe("value");
  });
  test("returns undefined for a missing key", () => {
    const cache = new Cache();
    expect(cache.get("nope")).toBeUndefined();
  });
  test("adding an existing key replaces the previous value", () => {
    const cache = new Cache();
    cache.add("key", "oldvalue");
    cache.add("key", "newvalue");
    expect(cache.get("key")).toBe("newvalue");
  });
});
