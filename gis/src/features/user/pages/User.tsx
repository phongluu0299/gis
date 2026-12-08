import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { userService } from "../services/user.service";
import type {
  DeleteUser,
  GetUsers,
  ParamGetUsers,
  UpdateActiveUser,
} from "../types/user.types";

import {userColumns} from "../components/UserColumns";
import { AppTable } from "@/components/comon/AppTable";
import UserFilter from "../components/UserFilter";
import AddUserDialog from "../components/AddUserDialog";
import { Button } from "@/components/ui/button";

import {RotateCw} from "lucide-react";
import EditUserDialog from "../components/EditUserDialog";
import { AppConfirmDialog } from "@/components/comon/AppConfirmDialog";
import UpdatePasswordDialog from "../components/UpdatePasswordDialog";
const defaultFilters: ParamGetUsers = {
  userName: "",
  fullName: "",
  emplID: "",
  active: "",
  email: "",
  phone: "",
};

const EMPTY_DATA: GetUsers[] = [];

export default function User() {

  //Block data table
  const [searchParams, setSearchParams] =
    useState<ParamGetUsers>(defaultFilters);

  const { data, isLoading, refetch, isFetching, error, isError } = useQuery({
    queryKey: ["user", "get", searchParams],
    queryFn: () => userService.get(searchParams),
    staleTime: 5 * 60 * 1000,
  });

  const users = data?.data ?? EMPTY_DATA;

  useEffect(() => {
    if (isError) {
      console.log(error);
      toast.error(error?.message || "Có lỗi xảy ra", {
        id: "user-error",
      });
    }
  }, [isError, error]);

  const isNotChangeSearchParams = (params: ParamGetUsers) => {
    return (
      ((params.userName ?? "") === (searchParams.userName ?? "")) &&
      ((params.fullName ?? "") === (searchParams.fullName ?? "")) &&
      ((params.emplID ?? "") === (searchParams.emplID ?? "")) &&
      ((params.active ?? "") === (searchParams.active ?? ""))  &&
      ((params.email ?? "") === (searchParams.email ?? "")) &&
      ((params.phone ?? "") === (searchParams.phone ?? ""))
    );
  };
  const handleSearch = (params: ParamGetUsers) => {
    if (isNotChangeSearchParams(params)) {
      void refetch();
      return;
    }
    setSearchParams(params);
  };
  //End-Block data table

  //Block set action
  const [editUserId, setEditUserId] = useState<number | null>(null);
  const [deleteUserState, setDeleteUserState] = useState<DeleteUser | null>(null);
  const [updateActiveUserState, setUpdateActiveUserState] = useState<UpdateActiveUser | null>(null);
  const [updatePasswordUserState, setUpdatePasswordUserState] = useState<number | null>(null);
  const columns = userColumns({
    onEdit: (id) => {
      setEditUserId(id);
    },
   
    onDelete: (listUser) => {
      setDeleteUserState({
        userID: listUser.userID,
        userName: listUser.userName,
      });
    },
     onUpdateActive: (id, status) => {
      console.log(id, status);
      setUpdateActiveUserState({
        userID: id,
        active: status
      });
    },
    onUpdatePassword: (id) => {
      setUpdatePasswordUserState(id);
    }
  });
  //End-Block set action
  //Block delete
  const queryClient = useQueryClient();
  const mutationDelete = useMutation({ //Define request delete user
    mutationFn: userService.delete,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["user", "get"] });
      toast.success("Xóa người dùng thành công", { id: "user-success" });
    },
    onError: (err) => {
      toast.error(err.message || "Có lỗi xảy ra", { id: "user-error" });
    },
  });
  const deleteUser = (id: number | null) => {
    if (id !== null) {
      return mutationDelete.mutateAsync(id);
    }
  };
  //End-Block delete

  //Block update active user
  const mutationUpdateActive = useMutation({  //Define request update active
    mutationFn: userService.updateActive,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["user", "get"] });
      toast.success("Cập nhật trạng thái người dùng thành công", { id: "user-success" });
    },
    onError: (err) => {
      toast.error(err.message || "Có lỗi xảy ra", { id: "user-error" });
    },
  });
  const updateActive = (id: number | null, active: boolean | null | undefined) => {
    console.log(id, active, "confirm");
    if (id !== null) {
      return mutationUpdateActive.mutateAsync({ id, active });
    }
  };
  //End-Block update active user
  return (
  <>
    <div className="space-y-6 p-4">
      <div>
        <h1 className="text-3xl font-bold text-slate-950">
          Nhóm người dùng
        </h1>

        <div className="mt-2"></div>
      </div>

       <UserFilter
        onSearch={handleSearch}
        isFetching={isFetching}
        defaultFilters={defaultFilters}
      /> 

      <div
        className="
          overflow-hidden rounded-3xl bg-white
          shadow-[0_16px_40px_rgba(15,23,42,0.06)]
        "
      >
        <div className="flex justify-start gap-2 p-4">
           <AddUserDialog />

             <Button type="button" variant="success" onClick={() => refetch()} className="cursor-pointer" title="Làm mới">
            <RotateCw className="h-4 w-4" />
           </Button>
        </div>
        {isError && (
          <div role="alert" className="space-y-2 px-4 pb-4 text-red-600">
            <p>
              {data
                ? "Không thể cập nhật danh sách. Dữ liệu bên dưới có thể chưa mới nhất."
                : "Không thể tải danh sách người dùng."}
              {" "}{error.message}
            </p>
            <Button type="button" variant="outline" disabled={isFetching} onClick={() => refetch()}>
              {isFetching ? "Đang thử lại..." : "Thử lại"}
            </Button>
          </div>
        )}
        {(!isError || data !== undefined) && (
          <AppTable
            data={users}
            columns={columns}
            isloading={isLoading}
            bordered
          />
        )}
       
      </div>
    </div>

    {editUserId !== null && (
      <EditUserDialog
        key={editUserId}
        id={editUserId}
        open={!!editUserId}
        onOpenChange={(open) => {
          if (!open) setEditUserId(null);
        }}
      />
    )}

    {updatePasswordUserState !== null && (
      <UpdatePasswordDialog
        id={updatePasswordUserState}
        open={!!updatePasswordUserState}
        onOpenChange={(open) => {
          if (!open) setUpdatePasswordUserState(null);
        }}
      />
    )}

    <AppConfirmDialog
      open={!!deleteUserState?.userID}
      onOpenChange={(open) => {
          if (!open) setDeleteUserState(null);
        }}
      onConfirm={() => deleteUser(deleteUserState?.userID ?? null)}
      description={`Bạn chắc chắn muốn xóa người dùng "${deleteUserState?.userName}"?`}
    />
   
    <AppConfirmDialog
      open={!!updateActiveUserState?.userID}
      onOpenChange={(open) => {
          if (!open) setUpdateActiveUserState(null);
        }}
      onConfirm={() => updateActive(updateActiveUserState?.userID ?? null, updateActiveUserState?.active ?? false)}
      description={`Xác nhận chuyển trạng thái sang ${updateActiveUserState?.active ? "Hoạt động" : "Ngừng hoạt động"}`}
    />
  </>
  );
}
