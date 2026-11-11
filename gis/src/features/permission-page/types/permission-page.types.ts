export type PageItem = {
  pageID: number;
  parent: number | null;
  display: string | null;
};

export type PermissionPageAssignment = {
  permissionIDs: number[];
  pageIDs: number[];
};
