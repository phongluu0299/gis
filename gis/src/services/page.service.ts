import { axiosClient } from "@/lib/axios";
import type { Option, Result } from "../types/basetype";
import type { MenuItem } from "@/app/layouts/constants/menuItems";

export const pageService = {

  getMenuItem: async (id:number): Promise<Result<MenuItem[]>> => {
    const response = await axiosClient.get<Result<MenuItem[]>>(`/page/menuItem/${id}`);
    return response.data;
  },
  appOptions: async (): Promise<Option[]> => {
    const response = await axiosClient.get<Option[]>("/options/app");
    return response.data;
  },
  serviceOptions: async (): Promise<Option[]> => {
    const response = await axiosClient.get<Option[]>("/options/service");
    return response.data;
  },

};