import { axiosClient } from "@/lib/axios";
import type { Result } from "@/types/basetype";
import type { PageItem, PermissionPageAssignment } from "../types/permission-page.types";

const endpoints = { pages: "/page", check: "/permission-page/check", update: "/permission-page" };

function unwrap<T>(result: Result<T>): T {
  if (result.code >= 400) throw new Error(result.message || "Không thể xử lý phân quyền trang");
  if (result.data == null) throw new Error("Máy chủ không trả dữ liệu phân quyền trang");
  return result.data;
}

export const permissionPageService = {
  getPages: async (): Promise<PageItem[]> => {
    const { data } = await axiosClient.get<Result<PageItem[]>>(endpoints.pages);
    return unwrap(data).map(({ pageID, parent, display }) => ({ pageID, parent, display }));
  },
  check: async (permissionIDs: number[]): Promise<number[]> => {
    const { data } = await axiosClient.post<Result<number[]>>(endpoints.check, { permissionIDs });
    return unwrap(data);
  },
  update: async (payload: PermissionPageAssignment): Promise<void> => {
    const { data } = await axiosClient.put<Result<number>>(endpoints.update, payload);
    if (data.code >= 400) throw new Error(data.message || "Không thể cập nhật phân quyền trang");
  },
};
