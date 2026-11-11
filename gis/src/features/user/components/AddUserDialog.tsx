import { formatDateInput, parseDateInput } from "@/lib/date-time";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CirclePlus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {  FieldError } from "@/components/ui/field";
import { AppFieldText } from "@/components/comon/AppForm/AppFieldText";

import { Spinner } from "@/components/ui/spinner";
import { userService } from "../services/user.service";
import { createUserSchema } from "../schemas/user.schema";

import { handleFormError } from "@/lib/handle-form-error";

import type { CreateUserFormValues } from "../schemas/user.schema";
import { AppFieldDate } from "@/components/comon/AppForm";
const defaultValues: CreateUserFormValues = { 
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
export default function AddUserDialog() {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const {
    control,
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CreateUserFormValues>({
    resolver: zodResolver(createUserSchema),
    defaultValues: defaultValues,
  });
  const mutation = useMutation({ mutationFn: userService.create });
  const busy = isSubmitting || mutation.isPending;

  const changeOpen = (nextOpen: boolean) => {
    if (busy) return;
    reset();
    mutation.reset();
    setOpen(nextOpen);
  };

  const onSubmit = async (values: CreateUserFormValues) => {
    if (mutation.isPending) return;
    try {
      const result = await mutation.mutateAsync(values);
      await queryClient.invalidateQueries({ queryKey: ["user", "get"] });
      toast.success(result.message || "Thêm người dùng thành công");
      reset();
      setOpen(false);
    } catch (error) {
      handleFormError({
        error,
        fieldNames: createUserSchema.keyof().options,
        setError,
        fallbackMessage: "Không thể thêm người dùng. Vui lòng thử lại.",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="primary"
          className="cursor-pointer"
          title="Thêm người dùng"
          aria-label="Thêm người dùng"
        >
          <CirclePlus className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl bg-white p-6 text-slate-900 shadow-2xl ring-slate-200 sm:max-w-lg"
        showCloseButton={!busy}
      >
        <DialogHeader className="gap-2 pr-8">
          <DialogTitle className="text-xl font-semibold tracking-tight">
            Thêm người dùng
          </DialogTitle>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-6 pt-2"
          aria-busy={busy}
        >
          <input type="hidden" {...register("userID")} />
          <fieldset disabled={busy} className="space-y-6">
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
              required
              autoFocus
              autoComplete="off"
              error={errors.userName}
              {...register("userName")}
            />
              <AppFieldText
              label="Mã người dùng"
              id="add-user-emplID"
              required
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
                    onChange={(event) => field.onChange(parseDateInput(event.target.value))}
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
                {busy ? "Đang lưu..." : "Thêm người dùng"}
              </Button>
            </DialogFooter>
          </fieldset>
        </form>
      </DialogContent>
    </Dialog>
  );
}
