import { axiosClient } from "@/lib/axios";
import type { Result } from "@/types/basetype";
import type { PermissionUserAssignment } from "../types/permission-user.types";

export const permissionUserService = {
  check: async (userIDs: number[]): Promise<number[]> => {
    const { data } = await axiosClient.post<Result<number[]>>("/permission-user/check", { userIDs });
    if (data.code >= 400) throw new Error(data.message || "Không thể kiểm tra quyền của người dùng");
    if (data.data == null) throw new Error("Máy chủ không trả dữ liệu phân quyền");
    return data.data;
  },
  update: async (payload: PermissionUserAssignment): Promise<void> => {
    const { data } = await axiosClient.put<Result<string | null>>("/permission-user", payload);
    if (data.code >= 400) throw new Error(data.message || "Không thể cập nhật phân quyền người dùng");
  },
};
