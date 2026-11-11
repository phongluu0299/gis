import { formatDateInput, parseDateInput } from "@/lib/date-time";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FieldError } from "@/components/ui/field";
import { AppFieldText } from "@/components/comon/AppForm/AppFieldText";

import { Spinner } from "@/components/ui/spinner";
import { userService } from "../services/user.service";
import { updateUserSchema } from "../schemas/user.schema";
import type { UpdateUserFormValues } from "../schemas/user.schema";
import { handleFormError } from "@/lib/handle-form-error";

import { AppFieldDate } from "@/components/comon/AppForm";
import { SmoothHeight } from "@/components/comon/SmoothHeight";

const defaultValues: UpdateUserFormValues = {
  userName: "",
  fullName: "",
  email: "",
  phone: "",
  emplID: "",
  address: "",
  sex: -1,
  birthDay: null,
  userID: 0,
  avatar: "",
};
type EditDialogProps = {
  id: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function EditUserDialog({
  id,
  open,
  onOpenChange,
}: EditDialogProps) {
  const {
    control,
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<UpdateUserFormValues>({
    resolver: zodResolver(updateUserSchema),
    defaultValues,
  });

  const { data, isPending, isFetching, refetch, error, isError } = useQuery({
    queryKey: ["user", "get", id],
    queryFn: () => userService.getById(id),
    enabled: open,
  });

  useEffect(() => {
    if (data && !isDirty) {
      reset(data.data);
    }
  }, [data, isDirty, reset]);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (payload: UpdateUserFormValues) =>
      userService.update(payload, id),
  });
  const busy = isSubmitting || mutation.isPending;

  const changeOpen = (nextOpen: boolean) => {
    if (busy) return;
    reset();
    mutation.reset();
    onOpenChange(nextOpen);
  };

  const onSubmit = async (values: UpdateUserFormValues) => {
    if (mutation.isPending || isPending || isError || !data) return;
    try {
      const result = await mutation.mutateAsync(values);
      await queryClient.invalidateQueries({ queryKey: ["user", "get"] });
      toast.success(result.message || "Cập nhật người dùng thành công");
      reset();
      onOpenChange(false);
    } catch (error) {
      handleFormError({
        error,
        fieldNames: updateUserSchema.keyof().options,
        setError,
        fallbackMessage: "Không thể cập nhật người dùng. Vui lòng thử lại.",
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
            Cập nhật người dùng
          </DialogTitle>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-6 pt-2"
          aria-busy={busy || isPending}
        >
          <SmoothHeight>
            {isPending && (
              <div
                role="status"
                className="flex items-center gap-2 text-slate-500"
              >
                <Spinner className="h-4 w-4" />
                Đang tải thông tin người dùng...
              </div>
            )}
            {isError && (
              <div role="alert" className="space-y-2 text-red-600">
                <p>{error.message || "Không thể tải thông tin người dùng."}</p>
                <Button
                  type="button"
                  variant="outline"
                  disabled={isFetching}
                  onClick={() => refetch()}
                >
                  {isFetching ? "Đang thử lại..." : "Thử lại"}
                </Button>
              </div>
            )}
            {!isPending && !isError && data && (
              <fieldset disabled={busy} className="space-y-6">
                <input type="hidden" {...register("userID")} />
                <AppFieldText
                  label="Tên người dùng"
                  id="add-user-name"
                  required
                  autoFocus
                  autoComplete="off"
                  error={errors.fullName}
                  {...register("fullName")}
                />
                <AppFieldText
                  label="Tài khoản"
                  id="add-user-username"
                  disabled
                  autoFocus
                  autoComplete="off"
                  error={errors.userName}
                  {...register("userName")}
                />
                <AppFieldText
                  label="Mã người dùng"
                  id="add-user-emplID"
                  disabled
                  autoFocus
                  autoComplete="off"
                  error={errors.emplID}
                  {...register("emplID")}
                />
                <AppFieldText
                  label="Email"
                  id="add-user-email"
                  autoFocus
                  autoComplete="off"
                  error={errors.email}
                  {...register("email")}
                />

                <AppFieldText
                  label="Phone"
                  id="add-user-phone"
                  autoFocus
                  autoComplete="off"
                  error={errors.phone}
                  {...register("phone")}
                />

                <AppFieldText
                  label="Địa chỉ"
                  id="add-user-address"
                  autoFocus
                  autoComplete="off"
                  error={errors.address}
                  {...register("address")}
                />
                <Controller
                  name="birthDay"
                  control={control}
                  render={({ field }) => (
                    <AppFieldDate
                      {...field}
                      label="Ngày sinh"
                      value={formatDateInput(field.value)}
                      onChange={(event) =>
                        field.onChange(parseDateInput(event.target.value))
                      }
                      error={errors.birthDay}
                    />
                  )}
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
          </SmoothHeight>
        </form>
      </DialogContent>
    </Dialog>
  );
}
