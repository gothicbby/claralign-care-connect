import { expect, test } from "bun:test";
import { MAINTENANCE_MODE } from "../src/config/maintenance";

test("the brand refresh keeps site-wide maintenance enabled", () => {
  expect(MAINTENANCE_MODE).toBe(true);
});