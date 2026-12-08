
import {  useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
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
import { Spinner } from "@/components/ui/spinner";
import { userService } from "../services/user.service";
import { updatePasswordUserSchema } from "../schemas/user.schema";
import type { UpdatePasswordUserFormValues } from "../schemas/user.schema";
import { handleFormError } from "@/lib/handle-form-error";


import { randomString } from "@/utils/ultils";
import { AppFieldPasswordShow } from "@/components/comon/AppForm/AppFieldPasswordShow";

const defaultValues: UpdatePasswordUserFormValues = {
 
  password: "",
};
type UpdatePasswordDialogProps = {
  id: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function UpdatePasswordDialog({
  id,
  open,
  onOpenChange,
}: UpdatePasswordDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<UpdatePasswordUserFormValues>({
    resolver: zodResolver(updatePasswordUserSchema),
    defaultValues,
  });

  const mutation = useMutation({
    mutationFn: (payload: UpdatePasswordUserFormValues) =>
      userService.updatePassword(payload, id),
  });
  const busy = isSubmitting || mutation.isPending;

  const changeOpen = (nextOpen: boolean) => {
    if (busy) return;
    reset();
    mutation.reset();
    onOpenChange(nextOpen);
  };

  const onSubmit = async (values: UpdatePasswordUserFormValues) => {
    if (mutation.isPending) return;
    try {
      const result = await mutation.mutateAsync(values);
      toast.success(result.message || "Cập nhật mật khẩu thành công");
      reset();
      onOpenChange(false);
    } catch (error) {
      handleFormError({
        error,
        fieldNames: updatePasswordUserSchema.keyof().options,
        setError,
        fallbackMessage: "Không thể cập nhật mật khẩu. Vui lòng thử lại.",
      });
    }
  };

  const randomPassword = () => {
    const newPassword = randomString(10);
    setValue("password", newPassword,{
      shouldValidate: true,
    });
  };

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogContent
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl bg-white p-6 text-slate-900 shadow-2xl ring-slate-200 sm:max-w-lg"
        showCloseButton={!busy}
      >
        <DialogHeader className="gap-2 pr-8">
          <DialogTitle className="text-xl font-semibold tracking-tight">
            Cập nhật mật khẩu
          </DialogTitle>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-6 pt-2"
          aria-busy={busy}
        >
              <fieldset disabled={busy} className="space-y-6">
                <AppFieldPasswordShow
                  label="Mật khẩu mới"
                  id="add-user-password"
                  required
                  autoFocus
                  autoComplete="off"
                  error={errors.password}
                  {...register("password")}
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
                      type="button"
                      variant="success"
                      className="min-w-20"
                      size="lg"
                      onClick={randomPassword}
                    >
                      Ngẫu nhiên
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
        </form>
      </DialogContent>
    </Dialog>
  );
}
