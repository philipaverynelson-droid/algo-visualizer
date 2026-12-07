import type { NPCStep, TreeNode } from "../../types";

export const SUBSET_ITEMS = [5, 11, 7, 2, 9];
export const SUBSET_TARGET = 18;

export function generateSubsetSumSteps(): { steps: NPCStep[]; solutionIds: string[] } {
  const nodes: TreeNode[] = [];
  const steps: NPCStep[] = [];
  let solutionIds: string[] = [];
  let counter = 0;

  const pushStep = (description: string, activeId?: string) => {
    steps.push({ nodes: nodes.map((n) => ({ ...n })), activeId, description });
  };

  function label(index: number, sum: number) {
    return index >= SUBSET_ITEMS.length ? `sum=${sum}` : `i=${index}, sum=${sum}`;
  }

  function recurse(index: number, sum: number, parentId: string | undefined): void {
    const id = `n${counter++}`;
    const isSolution = sum === SUBSET_TARGET;
    const isDead = sum > SUBSET_TARGET || (index >= SUBSET_ITEMS.length && sum !== SUBSET_TARGET);

    const status: TreeNode["status"] = isSolution ? "solution" : isDead ? "dead" : "active";
    nodes.push({ id, label: label(index, sum), parentId, status });

    if (isSolution) {
      solutionIds.push(id);
      pushStep(`Found a valid subset summing to ${SUBSET_TARGET}! (node ${label(index, sum)})`, id);
      return;
    }
    if (isDead) {
      pushStep(
        sum > SUBSET_TARGET
          ? `Sum ${sum} exceeds target ${SUBSET_TARGET} — prune this branch.`
          : `Ran out of items without reaching target ${SUBSET_TARGET} — dead end.`,
        id
      );
      return;
    }
    if (index >= SUBSET_ITEMS.length) {
      pushStep(`No items left; sum=${sum} ≠ target.`, id);
      return;
    }

    pushStep(`Considering item[${index}] = ${SUBSET_ITEMS[index]} with running sum ${sum}.`, id);
    recurse(index + 1, sum + SUBSET_ITEMS[index], id);
    recurse(index + 1, sum, id);
  }

  pushStep(`Brute-force search: does any subset of [${SUBSET_ITEMS.join(", ")}] sum to ${SUBSET_TARGET}?`);
  recurse(0, 0, undefined);
  pushStep(
    solutionIds.length > 0
      ? `Search complete. Explored ${nodes.length} nodes (exponential in the worst case); found ${solutionIds.length} solution(s).`
      : `Search complete. Explored ${nodes.length} nodes; no subset sums to ${SUBSET_TARGET}.`
  );

  return { steps, solutionIds };
}
