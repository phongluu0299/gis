import { parseApiDate, serializeBirthDay } from "@/lib/date-time";
import type { Result } from "@/types/basetype";
import type { ParamGetUsers,  GetUsers, User } from "../types/user.types";
import { axiosClient } from "@/lib/axios";
import type { CreateUserFormValues, UpdatePasswordUserFormValues, UpdateUserFormValues } from "../schemas/user.schema";

type UserResponse<T> = Omit<T, "birthDay"> & { birthDay?: string | null };

export const userService = {

    create: async (payload: CreateUserFormValues): Promise<Result<number>> => {
        const response = await axiosClient.post<Result<number>>("/user", { ...payload, birthDay: serializeBirthDay(payload.birthDay) });
        if (response.data.code >= 400) {
            throw new Error(response.data.message || "Không thể thêm người dùng");
        }
        return response.data;
    },

    update: async (payload: UpdateUserFormValues, id: number): Promise<Result<number>> => {
        const response = await axiosClient.put<Result<number>>(`/user/${id}`, { ...payload, birthDay: serializeBirthDay(payload.birthDay) });
        if (response.data.code >= 400) {
            throw new Error(response.data.message || "Không thể cập nhật người dùng");
        }
        return response.data;
    },

    get: async (param: ParamGetUsers): Promise<Result<GetUsers[]>> => {
        const response = await axiosClient.get<Result<UserResponse<GetUsers>[]>>("/user", { params: param });
        if (response.data.code >= 400) {
            throw new Error(response.data.message || "Không thể tải danh sách người dùng");
        }
        return { ...response.data, data: response.data.data.map((user) => ({ ...user, birthDay: parseApiDate(user.birthDay) })) };
    },
    getById: async (id: number): Promise<Result<User>> => {
        const response = await axiosClient.get<Result<UserResponse<User>>>(`/user/${id}`);
        if (response.data.code >= 400 || response.data.data == null) {
            throw new Error(response.data.message || "Không thể tải thông tin người dùng");
        }
        return { ...response.data, data: { ...response.data.data, birthDay: parseApiDate(response.data.data.birthDay) } };
    },
    delete: async (id: number): Promise<Result<number>> => {
        const response = await axiosClient.delete<Result<number>>(`/user/${id}`);
        if (response.data.code >= 400) {
            throw new Error(response.data.message || "Không thể xóa người dùng");
        }
        return response.data;
    },
    updateActive: async (payload: { id: number; active: boolean | null | undefined }): Promise<Result<number>> => {
        console.log(payload, "updateActive");
        const response = await axiosClient.patch<Result<number>>(`/user/${payload.id}/active`, { active: payload.active });
        if (response.data.code >= 400) {
            throw new Error(response.data.message || "Không thể cập nhật trạng thái người dùng");
        }
        return response.data;
    },
    updatePassword: async (payload: UpdatePasswordUserFormValues, id: number): Promise<Result<number>> => {
        const response = await axiosClient.patch<Result<number>>(`/user/${id}/password`, payload);
        if (response.data.code >= 400) {
            throw new Error(response.data.message || "Không thể cập nhật mật khẩu người dùng");
        }
        return response.data;
    }
};