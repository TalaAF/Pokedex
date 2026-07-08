import { afterEach, expect, test, vi } from "vitest";
import { Cache } from "./pokecache.js";

afterEach(() => {
  vi.useRealTimers();
});

test("Cache reaps expired entries", async () => {
  vi.useFakeTimers();

  const cache = new Cache(1000);
  cache.add("https://example.com", "testdata");

  expect(cache.get("https://example.com")).toBe("testdata");

  await vi.advanceTimersByTimeAsync(2000);

  expect(cache.get("https://example.com")).toBeUndefined();

  cache.stopReapLoop();
});
