import { expect, test } from "bun:test";
import { debounce } from "./debounce";

test("debounce only allows call delay 1000ms", async () => {
  let count = 0;

  const debounced = debounce(() => count++, 100);

  debounced();
  debounced();
  debounced();
  await new Promise((resolve) => setTimeout(resolve, 100));

  expect(count).toBe(1);
});
