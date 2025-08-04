import { test, expect } from "bun:test";
import { throttle } from "./throttle";

test("throttle only allows call call every 1000ms", async () => {
  let count = 0;
  const throttled = throttle(() => count++, 100);

  throttled();
  throttled();
  throttled();

  expect(count).toBe(1);
});
