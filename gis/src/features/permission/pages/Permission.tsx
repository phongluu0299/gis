import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { permissionService } from "../services/permission.service";
import type {
  DeletePermission,
  Permission,
  ParamListPermission,
} from "../types/permission.types";

import {permissionColumns} from "../components/PermissionColumns";
import { AppTable } from "@/components/comon/AppTable";
import PermissionFilter from "../components/PermissionFilter";
import AddPermissionDialog from "../components/AddPermissionDialog";
import { Button } from "@/components/ui/button";

import {RotateCw} from "lucide-react";
import EditPermissionDialog from "../components/EditPermissionDialog";
import { AppConfirmDialog } from "@/components/comon/AppConfirmDialog";
const defaultFilters: ParamListPermission = {
  permissionName: "",
  description: ""
};

const EMPTY_DATA: Permission[] = [];

export default function Permission() {

  //Block data table
  const [searchParams, setSearchParams] =
    useState<ParamListPermission>(defaultFilters);

  const { data, isLoading, refetch, isFetching, error, isError } = useQuery({
    queryKey: ["permission", "get", searchParams],
    queryFn: () => permissionService.get(searchParams),
    staleTime: 5 * 60 * 1000,
  });

  const permissions = data?.data ?? EMPTY_DATA;

  useEffect(() => {
    if (isError) {
      console.log(error);
      toast.error(error?.message || "Có lỗi xảy ra", {
        id: "permission-error",
      });
    }
  }, [isError, error]);

  const handleSearch = (params: ParamListPermission) => {
    if (((params.permissionName ?? "") === (searchParams.permissionName ?? "")) &&
    ((params.description ?? "") === (searchParams.description ?? ""))
    ) {
      void refetch();
      return;
    }
    setSearchParams(params);
  };
  //End-Block data table

  //Block set action
  const [editPermissionId, setEditPermissionId] = useState<number | null>(null);
  const [deletePermissionState, setDeletePermissionState] = useState<DeletePermission | null>(null);
  const columns = permissionColumns({
    onEdit: (id) => {
      setEditPermissionId(id);
    },
    onDelete: (listPermission) => {
      setDeletePermissionState({
        permissionID: listPermission.permissionID,
        permissionName: listPermission.permissionName,
      });
    },
  });
  //End-Block set action
  //Block delete
  const queryClient = useQueryClient();
  const mutationDelete = useMutation({ 
    mutationFn: permissionService.delete,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["permission", "get"] });
      toast.success("Xóa quyền thành công", { id: "permission-success" });
    },
    onError: (err) => {
      toast.error(err.message || "Có lỗi xảy ra", { id: "permission-error" });
    },
  });
  const deletePermission = (id: number | null) => {
    if (id !== null) {
      return mutationDelete.mutateAsync(id);
    }
  };
  //End-Block delete
  return (
  <>
    <div className="space-y-6 p-4">
      <div>
        <h1 className="text-3xl font-bold text-slate-950">
          Nhóm quyền
        </h1>

        <div className="mt-2"></div>
      </div>

       <PermissionFilter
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
           <AddPermissionDialog />

             <Button type="button" variant="success" onClick={() => refetch()} className="cursor-pointer" title="Làm mới">
            <RotateCw className="h-4 w-4" />
           </Button>
        </div>
        {isError && (
          <div role="alert" className="space-y-2 px-4 pb-4 text-red-600">
            <p>
              {data
                ? "Không thể cập nhật danh sách. Dữ liệu bên dưới có thể chưa mới nhất."
                : "Không thể tải danh sách quyền."}
              {" "}{error.message}
            </p>
            <Button type="button" variant="outline" disabled={isFetching} onClick={() => refetch()}>
              {isFetching ? "Đang thử lại..." : "Thử lại"}
            </Button>
          </div>
        )}
        {(!isError || data !== undefined) && (
          <AppTable
            data={permissions}
            columns={columns}
            isloading={isLoading}
            bordered
          />
        )}
       
      </div>
    </div>

    {editPermissionId !== null && (
      <EditPermissionDialog
        key={editPermissionId}
        id={editPermissionId}
        open={!!editPermissionId}
        onOpenChange={(open) => {
          if (!open) setEditPermissionId(null);
        }}
      />
    )}

    <AppConfirmDialog
      open={!!deletePermissionState?.permissionID}
      onOpenChange={(open) => {
          if (!open) setDeletePermissionState(null);
        }}
      onConfirm={() => deletePermission(deletePermissionState?.permissionID ?? null)}
      description={`Bạn chắc chắn muốn xóa quyền "${deletePermissionState?.permissionName}"?`}
    />
  </>
  );
}
