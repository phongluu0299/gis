import type { PageItem } from "../types/permission-page.types";

export type PageTreeNode = { value: string; label: string; children?: PageTreeNode[] };

export function includePageAncestors(nodes: PageTreeNode[], checked: string[]): string[] {
  const selected = new Set(checked);
  function visit(node: PageTreeNode): boolean {
    const childrenSelected = (node.children ?? []).map(visit).some(Boolean);
    if (childrenSelected) selected.add(node.value);
    return selected.has(node.value);
  }
  nodes.forEach(visit);
  return [...selected];
}

export function togglePageBranch(nodes: PageTreeNode[], checked: string[], value: string, enabled: boolean): string[] {
  const selected = new Set(checked);
  function toggle(node: PageTreeNode) {
    if (enabled) selected.add(node.value);
    else selected.delete(node.value);
    node.children?.forEach(toggle);
  }
  function find(branches: PageTreeNode[]) {
    for (const node of branches) {
      if (node.value === value) toggle(node);
      else if (node.children) find(node.children);
    }
  }
  find(nodes);
  return includePageAncestors(nodes, [...selected]);
}

export function buildPageTree(pages: PageItem[]): PageTreeNode[] {
  const items = new Map(pages.map((page) => [page.pageID, page]));
  if (items.size !== pages.length) throw new Error("Danh sách trang có PageID trùng nhau");
  const nodes = new Map(pages.map((page) => [page.pageID, {
    value: String(page.pageID), label: page.display || `Trang ${page.pageID}`,
  } as PageTreeNode]));
  const roots: PageTreeNode[] = [];
  for (const page of pages) {
    const ancestors = new Set([page.pageID]);
    let parent = page.parent;
    while (parent != null && items.has(parent)) {
      if (ancestors.has(parent)) throw new Error("Cấu trúc Parent của trang có vòng lặp");
      ancestors.add(parent);
      parent = items.get(parent)!.parent;
    }
    const node = nodes.get(page.pageID)!;
    const parentNode = page.parent == null ? undefined : nodes.get(page.parent);
    if (parentNode) (parentNode.children ??= []).push(node);
    else roots.push(node);
  }
  return roots;
}
