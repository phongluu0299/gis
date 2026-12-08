import { z } from "zod";

export const createUserSchema = z.object({
  emplID: z
    .string()
    .trim()
    .min(1, "Mã người dùng không được để trống")
    .max(50, "Mã người dùng không được vượt quá 50 ký tự"),
  fullName: z
    .string()
    .trim()
    .min(1, "Họ và tên không được để trống")
    .max(150, "Họ và tên không được vượt quá 150 ký tự"),
  email: z
    .string()
    .trim()
    .max(150, "Email không được vượt quá 150 ký tự")
    .pipe(z.email("Email không hợp lệ"))
    .nullish(),
  phone: z
    .string()
    .trim()
    .max(50, "Số điện thoại không được vượt quá 50 ký tự")
    .nullish(),
  userName: z
    .string()
    .trim()
    .min(1, "Tên tài khoản không được để trống")
    .max(50, "Tên tài khoản không được vượt quá 50 ký tự")
     .regex(
    /^[a-z0-9]+$/,
    "Chỉ chấp nhận chữ thường a-z và số 0-9"
  ),
  address: z.string().trim().nullish(),
  sex: z.number().min(-1).max(1).nullish(),
  userID: z.number().min(0, "ID người dùng không hợp lệ"),
  avatar: z
    .string()
    .trim()
    .max(250, "Đường dẫn avatar không được vượt quá 250 ký tự")
    .nullish(),
  birthDay: z.date().nullish(),
});

export const updateUserSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Họ và tên không được để trống")
    .max(150, "Họ và tên không được vượt quá 150 ký tự"),
  email: z
    .string()
    .trim()
    .max(150, "Email không được vượt quá 150 ký tự")
    .pipe(z.email("Email không hợp lệ"))
    .nullish(),
  phone: z
    .string()
    .trim()
    .max(50, "Số điện thoại không được vượt quá 50 ký tự")
    .nullish(),
  address: z.string().trim().nullish(),
  sex: z.number().min(-1).max(1).nullish(),
  birthDay: z.date().nullish(),
  userID: z.number().min(0, "ID người dùng không hợp lệ"),
  avatar: z
    .string()
    .trim()
    .max(250, "Đường dẫn avatar không được vượt quá 250 ký tự")
    .nullish(),
  userName: z
    .string()
    .trim()
    .min(1, "Tên tài khoản không được để trống")
    .max(50, "Tên tài khoản không được vượt quá 50 ký tự"),
  emplID: z
    .string()
    .trim()
    .min(1, "Mã người dùng không được để trống")
    .max(50, "Mã người dùng không được vượt quá 50 ký tự"),
});

export const updatePasswordUserSchema = z.object({
  password: z
    .string()
    .trim()
    .min(8, "Mật khẩu phải có ít nhất 8 ký tự")
    .max(50, "Mật khẩu không được vượt quá 50 ký tự")
    .regex(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{4,}$/,
      "Mật khẩu phải chứa ít nhất 1 chữ hoa, 1 chữ thường, 1 số và 1 ký tự đặc biệt"
    )
});

export type CreateUserFormValues = z.infer<typeof createUserSchema>;
export type UpdateUserFormValues = z.infer<typeof updateUserSchema>;
export type UpdatePasswordUserFormValues = z.infer<typeof updatePasswordUserSchema>;
