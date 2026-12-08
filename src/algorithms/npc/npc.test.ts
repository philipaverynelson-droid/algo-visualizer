import { describe, expect, it } from "vitest";
import { generateSubsetSumSteps, SUBSET_ITEMS, SUBSET_TARGET } from "./subsetSum";
import { generateTspSteps } from "./tsp";
import { cities, distance, START_CITY } from "./tspData";

describe("Subset Sum (brute force)", () => {
  const { steps, solutionIds } = generateSubsetSumSteps();
  const finalNodes = steps.at(-1)!.nodes;

  it("finds exactly as many solutions as there are subsets summing to the target", () => {
    let expected = 0;
    for (let mask = 0; mask < 1 << SUBSET_ITEMS.length; mask++) {
      const sum = SUBSET_ITEMS.reduce((s, v, i) => (mask & (1 << i) ? s + v : s), 0);
      if (sum === SUBSET_TARGET) expected++;
    }
    expect(solutionIds).toHaveLength(expected);
  });

  it("marks every solution node with status 'solution'", () => {
    for (const id of solutionIds) {
      expect(finalNodes.find((n) => n.id === id)?.status).toBe("solution");
    }
  });

  it("builds a well-formed tree (one root, every parent exists, at most two children)", () => {
    const byId = new Map(finalNodes.map((n) => [n.id, n]));
    expect(finalNodes.filter((n) => n.parentId === undefined)).toHaveLength(1);
    const childCount = new Map<string, number>();
    for (const n of finalNodes) {
      if (n.parentId === undefined) continue;
      expect(byId.has(n.parentId)).toBe(true);
      childCount.set(n.parentId, (childCount.get(n.parentId) ?? 0) + 1);
    }
    for (const count of childCount.values()) expect(count).toBeLessThanOrEqual(2);
  });

  it("never explores more than the full 2^(n+1)-1 tree", () => {
    expect(finalNodes.length).toBeLessThanOrEqual(2 ** (SUBSET_ITEMS.length + 1) - 1);
  });
});

describe("Traveling Salesman (brute force)", () => {
  const { steps, bestRoute, bestCost } = generateTspSteps();
  const routeSteps = steps.slice(1, -1); // drop intro + summary

  const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1));
  const cost = (route: string[]) =>
    route.slice(0, -1).reduce((s, c, i) => s + distance(c, route[i + 1]), 0);

  it("tries every (n-1)! ordering exactly once", () => {
    expect(routeSteps).toHaveLength(factorial(cities.length - 1));
    const keys = new Set(routeSteps.map((s) => s.route.join("")));
    expect(keys.size).toBe(routeSteps.length);
  });

  it("every route is a closed tour visiting each city once", () => {
    const allIds = cities.map((c) => c.id).sort();
    for (const { route } of routeSteps) {
      expect(route[0]).toBe(START_CITY);
      expect(route.at(-1)).toBe(START_CITY);
      expect(route.slice(0, -1).sort()).toEqual(allIds);
    }
  });

  it("reports each route's cost correctly", () => {
    for (const s of routeSteps) expect(s.cost).toBe(cost(s.route));
  });

  it("returns the minimum-cost tour", () => {
    const min = Math.min(...routeSteps.map((s) => s.cost));
    expect(bestCost).toBe(min);
    expect(cost(bestRoute)).toBe(min);
  });

  it("best cost never gets worse, and isNewBest flags only real improvements", () => {
    let prevBest = Infinity;
    for (const s of routeSteps) {
      expect(s.bestCost).toBeLessThanOrEqual(prevBest);
      expect(s.isNewBest).toBe(s.bestCost < prevBest);
      prevBest = s.bestCost;
    }
  });
});
