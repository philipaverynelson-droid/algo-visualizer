import type { TSPStep } from "../../types";
import { cities, distance, START_CITY } from "./tspData";

function permutations<T>(arr: T[]): T[][] {
  if (arr.length <= 1) return [arr];
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i++) {
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    for (const perm of permutations(rest)) {
      result.push([arr[i], ...perm]);
    }
  }
  return result;
}

function routeCost(route: string[]): number {
  let total = 0;
  for (let i = 0; i < route.length - 1; i++) total += distance(route[i], route[i + 1]);
  return total;
}

export function generateTspSteps(): { steps: TSPStep[]; bestRoute: string[]; bestCost: number } {
  const others = cities.map((c) => c.id).filter((id) => id !== START_CITY);
  const steps: TSPStep[] = [];

  let bestRoute: string[] = [];
  let bestCost = Infinity;

  const perms = permutations(others);

  steps.push({
    route: [],
    cost: 0,
    bestRoute: [],
    bestCost: Infinity,
    isNewBest: false,
    description: `Brute force: trying all ${perms.length} possible orderings of the remaining ${others.length} cities (fixing ${START_CITY} as the start).`,
  });

  for (const perm of perms) {
    const route = [START_CITY, ...perm, START_CITY];
    const cost = routeCost(route);
    const isNewBest = cost < bestCost;
    if (isNewBest) {
      bestCost = cost;
      bestRoute = route;
    }
    steps.push({
      route,
      cost,
      bestRoute,
      bestCost,
      isNewBest,
      description: isNewBest
        ? `Route ${route.join(" → ")} costs ${cost} — new best found!`
        : `Route ${route.join(" → ")} costs ${cost} — not better than current best (${bestCost}).`,
    });
  }

  steps.push({
    route: bestRoute,
    cost: bestCost,
    bestRoute,
    bestCost,
    isNewBest: false,
    description: `Search complete. Explored all ${perms.length} permutations (that's (n-1)! for n=${cities.length} cities — grows factorially). Optimal route: ${bestRoute.join(" → ")} with total cost ${bestCost}.`,
  });

  return { steps, bestRoute, bestCost };
}
