import type { Result } from "@/types/basetype";
import type { ParamListPermission, Permission, CreatePermission } from "../types/permission.types";
import { axiosClient } from "@/lib/axios";

// Service chuyển lỗi nghiệp vụ thành exception để query/mutation xử lý thống nhất.
export const permissionService = {
    create: async (payload: CreatePermission): Promise<Result<number>> => {
        const response = await axiosClient.post<Result<number>>("/permission", payload);
        if (response.data.code >= 400) {
            throw new Error(response.data.message || "Không thể thêm quyền");
        }
        return response.data;
    },

    update: async (payload: CreatePermission, id: number): Promise<Result<number>> => {
        const response = await axiosClient.put<Result<number>>(`/permission/${id}`, payload);
        if (response.data.code >= 400) {
            throw new Error(response.data.message || "Không thể cập nhật quyền");
        }
        return response.data;
    },

    get: async (param: ParamListPermission): Promise<Result<Permission[]>> => {
        const response = await axiosClient.get<Result<Permission[]>>("/permission", { params: param });
        if (response.data.code >= 400) {
            throw new Error(response.data.message || "Không thể tải danh sách quyền");
        }
        return response.data;
    },
    getById: async (id: number): Promise<Result<CreatePermission>> => {
        const response = await axiosClient.get<Result<CreatePermission>>(`/permission/${id}`);
        if (response.data.code >= 400 || response.data.data == null) {
            throw new Error(response.data.message || "Không thể tải thông tin quyền");
        }
        return response.data;
    },
    delete: async (id: number): Promise<Result<number>> => {
        const response = await axiosClient.delete<Result<number>>(`/permission/${id}`);
        if (response.data.code >= 400) {
            throw new Error(response.data.message || "Không thể xóa quyền");
        }
        return response.data;
    }
};
