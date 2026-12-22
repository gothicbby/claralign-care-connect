import { expect, test } from "bun:test";
import { planFocus, type FocusTask } from "../src/components/site/focusBudget";

const tasks: FocusTask[] = [
  { id: 3, name: "Notes", hours: 2, priority: "Normal" },
  { id: 1, name: "Update", hours: 2, priority: "High" },
  { id: 2, name: "Priorities", hours: 1.5, priority: "High" },
];
test("8 hours minus 3 commitments and 20% buffer leaves 4 hours", () => {
  const result = planFocus(8, 3, 20, tasks);
  expect(result.usable).toBe(4);
  expect(result.planned.map(t => t.id)).toEqual([1, 2]);
  expect(result.deferred.map(t => t.id)).toEqual([3]);
  expect(result.assigned).toBe(3.5);
  expect(result.remaining).toBe(0.5);
  expect(tasks.map(t => t.id)).toEqual([3, 1, 2]);
});
test("zero available hours defers all tasks", () => {
  const result = planFocus(0, 0, 20, tasks);
  expect(result.usable).toBe(0);
  expect(result.assigned).toBe(0);
  expect(result.remaining).toBe(0);
  expect(result.planned).toEqual([]);
  expect(result.deferred).toHaveLength(3);
});
test("100% buffer defers all tasks", () => {
  const result = planFocus(8, 3, 100, tasks);
  expect(result.usable).toBe(0);
  expect(result.planned).toEqual([]);
  expect(result.deferred).toHaveLength(3);
});
test("commitments exceeding total never create negative time", () => {
  expect(planFocus(2, 3, 0, tasks).usable).toBe(0);
});
test("invalid numbers throw", () => {
  for (const value of [NaN, Infinity, -Infinity, -1, 169]) {
    expect(() => planFocus(value, 3, 20, tasks)).toThrow();
    expect(() => planFocus(8, value, 20, tasks)).toThrow();
  }
  for (const value of [NaN, Infinity, -Infinity, -1, 101]) {
    expect(() => planFocus(8, 3, value, tasks)).toThrow();
  }
  for (const value of [NaN, Infinity, -Infinity, -1, 0, 169]) {
    expect(() => planFocus(8, 3, 20, [{ id: 1, name: "Invalid", hours: value, priority: "High" }])).toThrow();
  }
});
