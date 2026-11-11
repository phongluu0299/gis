import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FieldError } from "@/components/ui/field";
import { AppFieldText } from "@/components/comon/AppForm/AppFieldText";

import { Spinner } from "@/components/ui/spinner";
import { permissionService } from "../services/permission.service";
import { createPermissionSchema } from "../schemas/permission.schema";
import type { CreatePermission } from "../types/permission.types";
import { handleFormError } from "@/lib/handle-form-error";
import { AppFieldTextArea } from "@/components/comon/AppForm/AppFieldTextArea";

const defaultValues: CreatePermission = { permissionName: "", description: "" };
type EditPermissionDialogProps = {
  id: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function EditPermissionDialog({
  id,
  open,
  onOpenChange,
}: EditPermissionDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<CreatePermission>({
    resolver: zodResolver(createPermissionSchema),
    defaultValues,
  });

  const { data, isPending, isFetching, refetch, error, isError } = useQuery({
    queryKey: ["permission", "get", id],
    queryFn: () => permissionService.getById(id),
    enabled: open,
  });

  useEffect(() => {
    if (data && !isDirty) {
      reset(data.data);
    }
  }, [data, isDirty, reset]);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (payload: CreatePermission) => permissionService.update(payload, id),
  });
  const busy = isSubmitting || mutation.isPending;

  const changeOpen = (nextOpen: boolean) => {
    if (busy) return;
    reset();
    mutation.reset();
    onOpenChange(nextOpen);
  };

  const onSubmit = async (values: CreatePermission) => {
    if (mutation.isPending || isPending || isError || !data) return;
    try {
      const result = await mutation.mutateAsync(values);
      await queryClient.invalidateQueries({ queryKey: ["permission", "get"] });
      toast.success(result.message || "Cập nhật quyền thành công");
      reset();
      onOpenChange(false);
    } catch (error) {
      handleFormError({
        error,
        fieldNames: createPermissionSchema.keyof().options,
        setError,
        fallbackMessage: "Không thể cập nhật quyền. Vui lòng thử lại.",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogContent
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl bg-white p-6 text-slate-900 shadow-2xl ring-slate-200 sm:max-w-lg"
        showCloseButton={!busy}
      >
        <DialogHeader className="gap-2 pr-8">
          <DialogTitle className="text-xl font-semibold tracking-tight">
            Cập nhật quyền
          </DialogTitle>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-6 pt-2"
          aria-busy={busy || isPending}
        >
          {isPending && (
            <div role="status" className="flex items-center gap-2 text-slate-500">
              <Spinner className="h-4 w-4" />
              Đang tải thông tin quyền...
            </div>
          )}
          {isError && (
            <div role="alert" className="space-y-2 text-red-600">
              <p>{error.message || "Không thể tải thông tin quyền."}</p>
              <Button type="button" variant="outline" disabled={isFetching} onClick={() => refetch()}>
                {isFetching ? "Đang thử lại..." : "Thử lại"}
              </Button>
            </div>
          )}
          {!isPending && !isError && data && (
            <fieldset disabled={busy} className="space-y-6">
              <AppFieldText
                label="Tên quyền"
                id="edit-permission-name"
                placeholder="Ví dụ: Quản trị hệ thống"
                required
                autoFocus
                autoComplete="off"
                error={errors.permissionName}
                {...register("permissionName")}
              />
              <AppFieldTextArea
                label="Mô tả"
                id="edit-permission-description"
                placeholder="Mô tả ngắn về nhóm quyền này"
                error={errors.description}
                rows={4}
                {...register("description")}
              />
              <FieldError errors={[errors.root?.server]} />
  
              <DialogFooter className="-mx-6 -mb-6 gap-3 rounded-b-2xl border-slate-200 bg-slate-50 px-6 py-4">
                <Button
                  type="button"
                  variant="outline"
                  className="min-w-20"
                  size="lg"
                  onClick={() => changeOpen(false)}
                >
                  Hủy
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  className="min-w-28"
                  size="lg"
                >
                  {busy && <Spinner className="h-4 w-4" />}
                  {busy ? "Đang lưu..." : "Cập nhật"}
                </Button>
              </DialogFooter>
            </fieldset>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
