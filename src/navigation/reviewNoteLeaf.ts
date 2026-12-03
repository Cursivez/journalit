import type { Workspace, WorkspaceLeaf } from 'obsidian';

export type ReviewNoteOpenLocation = 'tab' | 'rightPane';

const REVIEW_PANE_SHARE = 1 / 3;

interface ResolveReviewPaneLeafOptions {
  workspace: Workspace;
  splitsAvailable: boolean;
  rememberedPaneGroupId: string | null;
  isReviewLeaf: (leaf: WorkspaceLeaf) => boolean;
}

export type ReviewPaneLeafResolution =
  | { kind: 'unavailable' }
  | { kind: 'in-place'; leaf: WorkspaceLeaf }
  | { kind: 'pane'; leaf: WorkspaceLeaf; paneGroupId: string | null };

function getWorkspaceItemId(item: unknown): string | null {
  return typeof item === 'object' &&
    item !== null &&
    'id' in item &&
    typeof item.id === 'string'
    ? item.id
    : null;
}

export function resolveReviewPaneLeaf({
  workspace,
  splitsAvailable,
  rememberedPaneGroupId,
  isReviewLeaf,
}: ResolveReviewPaneLeafOptions): ReviewPaneLeafResolution {
  if (!splitsAvailable) return { kind: 'unavailable' };

  const active = workspace.getMostRecentLeaf();
  if (!active || active.getContainer() !== workspace.rootSplit) {
    return { kind: 'unavailable' };
  }

  if (isReviewLeaf(active)) return { kind: 'in-place', leaf: active };

  const mainLeaves: WorkspaceLeaf[] = [];
  workspace.iterateRootLeaves((leaf) => {
    if (leaf.getContainer() === workspace.rootSplit) mainLeaves.push(leaf);
  });

  const paneLeaves =
    rememberedPaneGroupId === null
      ? []
      : mainLeaves.filter(
          (leaf) => getWorkspaceItemId(leaf.parent) === rememberedPaneGroupId
        );
  const paneLeaf = paneLeaves[0];
  if (paneLeaf) {
    const reviewLeaf = paneLeaves.find(isReviewLeaf);
    if (reviewLeaf) return pane(reviewLeaf);
    return pane(
      workspace.createLeafInParent(paneLeaf.parent, paneLeaves.length)
    );
  }

  const otherReviewLeaf = mainLeaves.find(
    (leaf) => leaf.parent !== active.parent && isReviewLeaf(leaf)
  );
  if (otherReviewLeaf) return pane(otherReviewLeaf);

  const leaf = workspace.createLeafBySplit(active, 'vertical');
  resizeReviewPane(active, leaf);
  return pane(leaf);
}

function pane(leaf: WorkspaceLeaf): ReviewPaneLeafResolution {
  return { kind: 'pane', leaf, paneGroupId: getWorkspaceItemId(leaf.parent) };
}

interface SizedWorkspaceItem {
  dimension?: number | null;
  setDimension(size: number | null): void;
}

function isSizedWorkspaceItem(item: unknown): item is SizedWorkspaceItem {
  return (
    typeof item === 'object' &&
    item !== null &&
    'setDimension' in item &&
    typeof item.setDimension === 'function'
  );
}

function resizeReviewPane(
  mainLeaf: WorkspaceLeaf,
  paneLeaf: WorkspaceLeaf
): void {
  const mainGroup: unknown = mainLeaf.parent;
  const paneGroup: unknown = paneLeaf.parent;
  if (!isSizedWorkspaceItem(mainGroup) || !isSizedWorkspaceItem(paneGroup)) {
    return;
  }
  const total =
    (typeof mainGroup.dimension === 'number' ? mainGroup.dimension : 0) +
      (typeof paneGroup.dimension === 'number' ? paneGroup.dimension : 0) ||
    100;
  mainGroup.setDimension(total * (1 - REVIEW_PANE_SHARE));
  paneGroup.setDimension(total * REVIEW_PANE_SHARE);
}
