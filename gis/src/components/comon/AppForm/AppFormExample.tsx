import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { loadExampleOptions } from "./example-options";
import {
  AppFieldText, AppFieldTextArea, AppFieldNumber, AppFieldPassword, AppFieldEmail,
  AppFieldTel, AppFieldUrl, AppFieldSearch, AppFieldDate, AppFieldMonth,
  AppFieldWeek, AppFieldTime, AppFieldDateTime, AppFieldFile, AppFieldColor,
  AppFieldRange, AppFieldCheckbox, AppFieldCheckboxGroup, AppFieldRadioGroup,
  AppFieldSwitch, AppFieldSelect, AppFieldCombobox, AppFieldMultiSelect,
  AppFieldAsyncCombobox,
  type AppFieldOption,
} from "./index";
import { Copy } from "lucide-react";
import { Card } from "@/components/ui/card";

type ExampleValues = {
  name: string;
  description: string;
  quantity: number;
  password: string;
  email: string;
  phone: string;
  website: string;
  search: string;
  date: string;
  month: string;
  week: string;
  time: string;
  appointment: string;
  files?: FileList;
  color: string;
  level: number;
  accepted: boolean;
  notifications: boolean;
  status: string;
  categories: string[];
  role: string;
  city: string;
  tags: string[];
  remoteUnit: AppFieldOption | null;
};

const options: AppFieldOption[] = [
  { value: "admin", label: "Quản trị" },
  { value: "editor", label: "Biên tập" },
  { value: "viewer", label: "Chỉ xem" },
  { value: "archived", label: "Ngừng sử dụng", disabled: true },
];
const cities: AppFieldOption[] = [
  { value: "hanoi", label: "Hà Nội" },
  { value: "danang", label: "Đà Nẵng" },
  { value: "hcm", label: "Thành phố Hồ Chí Minh" },
];
const defaultValues: ExampleValues = {
  name: "", description: "", quantity: 1, password: "", email: "", phone: "",
  website: "", search: "", date: "", month: "", week: "", time: "",
  appointment: "", color: "#4f46e5", level: 50, accepted: false,
  notifications: true, status: "active", categories: [], role: "", city: "", tags: [], remoteUnit: null,
};

// Form tham khảo độc lập; chưa gắn vào route hay gửi dữ liệu tới API.
export default function AppFormExample() {
  const [result, setResult] = useState<string>();
  const { register, control, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<ExampleValues>({ defaultValues });

  const submit = (values: ExampleValues) => {
    setResult(JSON.stringify({
      ...values,
      password: values.password ? "(đã nhập)" : "",
      files: Array.from(values.files ?? []).map((file) => file.name),
    }, null, 2));
  };

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-950">Các trường nhập liệu</h1>
        <p className="mt-2 text-sm text-slate-500">Form mẫu với giao diện thống nhất và kiểm tra dữ liệu.</p>
      </header>
      <form noValidate onSubmit={handleSubmit(submit)} className="space-y-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
        <fieldset disabled={isSubmitting} className="grid gap-6 sm:grid-cols-2">
      
          <AppFieldText 
          onClick={
              () =>  {
                navigator.clipboard.writeText(`
                <AppFieldText label="Họ tên" required placeholder="Nhập họ tên" error={errors.name}
            {...register("name", { required: "Vui lòng nhập họ tên" })} />`
          ); console.log("Đã click")
              }
            }
          
          label="Họ tên" required placeholder="Nhập họ tên" error={errors.name}
            {...register("name", { required: "Vui lòng nhập họ tên" })} />
      

          <AppFieldEmail label="Email" required placeholder="ten@example.com" error={errors.email}
            {...register("email", { required: "Vui lòng nhập email", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email không hợp lệ" } })} />
          <AppFieldPassword label="Mật khẩu" autoComplete="new-password" error={errors.password}
            description="Để trống hoặc nhập ít nhất 8 ký tự."
            {...register("password", { validate: (value) => !value || value.length >= 8 || "Mật khẩu cần ít nhất 8 ký tự" })} />
          <AppFieldNumber label="Số lượng" min={1} step={1} required error={errors.quantity}
            {...register("quantity", { valueAsNumber: true, required: "Vui lòng nhập số lượng", min: { value: 1, message: "Số lượng phải từ 1" } })} />
          <AppFieldTel label="Điện thoại" autoComplete="tel" {...register("phone")} />
          <AppFieldUrl label="Website" placeholder="https://example.com" error={errors.website}
            {...register("website", { validate: (value) => !value || /^https?:\/\//.test(value) || "URL cần bắt đầu bằng http:// hoặc https://" })} />
          <AppFieldSearch label="Tìm kiếm" placeholder="Nhập từ khóa" {...register("search")} />
          <AppFieldSelect label="Vai trò" options={options} required error={errors.role}
            {...register("role", { required: "Vui lòng chọn vai trò" })} />
          <Controller name="city" control={control} rules={{ required: "Vui lòng chọn thành phố" }}
            render={({ field, fieldState }) => (
              <AppFieldCombobox label="Thành phố" options={cities} required isClearable
                name={field.name} ref={field.ref} onBlur={field.onBlur} error={fieldState.error}
                value={cities.find((option) => option.value === field.value) ?? null}
                onChange={(option) => field.onChange(option?.value ?? "")} />
            )} />
          <Controller name="tags" control={control} render={({ field, fieldState }) => (
            <AppFieldMultiSelect label="Nhiều vai trò" options={options}
              name={field.name} ref={field.ref} onBlur={field.onBlur} error={fieldState.error}
              value={options.filter((option) => field.value.includes(option.value))}
              onChange={(selected) => field.onChange(selected.map((option) => option.value))} />
          )} />
          <AppFieldDate label="Ngày" {...register("date")} />
          <Controller name="remoteUnit" control={control} render={({ field, fieldState }) => (
            <AppFieldAsyncCombobox label="Đơn vị (tìm kiếm và tải thêm)"
              description="Dữ liệu giả lập: 60 đơn vị, mỗi trang 15 mục. Gõ để tìm hoặc cuộn xuống cuối."
              queryKey={["example", "units"]} loadOptions={loadExampleOptions} isClearable
              name={field.name} ref={field.ref} onBlur={field.onBlur} value={field.value}
              onChange={field.onChange} error={fieldState.error} />
          )} />
          <AppFieldMonth label="Tháng" {...register("month")} />
          <AppFieldWeek label="Tuần" {...register("week")} />
          <AppFieldTime label="Giờ" step={60} {...register("time")} />
          <AppFieldDateTime label="Lịch hẹn" description="Ngày giờ địa phương, không tự chuyển múi giờ." {...register("appointment")} />
          <AppFieldColor label="Màu hiển thị" defaultValue={defaultValues.color} {...register("color")} />
          <AppFieldRange label="Mức độ" min={0} max={100} step={5} {...register("level", { valueAsNumber: true })} />
          <AppFieldFile label="Tệp đính kèm" multiple description="Có thể chọn nhiều tệp." {...register("files")} />
          <AppFieldRadioGroup label="Trạng thái" direction="horizontal"
            options={[{ value: "active", label: "Hoạt động" }, { value: "inactive", label: "Tạm dừng" }]}
            {...register("status")} />
          <Controller name="categories" control={control}
            rules={{ validate: (value) => value.length > 0 || "Chọn ít nhất một mục" }}
            render={({ field, fieldState }) => (
              <AppFieldCheckboxGroup label="Phạm vi truy cập" options={options} required
                name={field.name} ref={field.ref} onBlur={field.onBlur} value={field.value}
                onValueChange={field.onChange} error={fieldState.error} />
            )} />
          <AppFieldSwitch label="Nhận thông báo" {...register("notifications")} />
          <AppFieldCheckbox label="Đồng ý điều khoản" required error={errors.accepted}
            {...register("accepted", { required: "Vui lòng đồng ý điều khoản" })} />
          <AppFieldText label="Chỉ đọc" value="Thông tin tham khảo" readOnly />
          <AppFieldText label="Đã vô hiệu hóa" value="Không thể chỉnh sửa" disabled />
          <AppFieldTextArea label="Mô tả" rows={4} fieldClassName="sm:col-span-2" {...register("description")} />
        </fieldset>
        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
          <Button type="button" variant="outline" onClick={() => { reset(); setResult(undefined); }}>Đặt lại</Button>
          <Button type="submit" disabled={isSubmitting}>Kiểm tra form</Button>
        </div>
      </form>
      {result && <section aria-label="Kết quả form" className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="mb-3 font-semibold">Dữ liệu hợp lệ</h2>
        <pre className="overflow-auto text-xs text-slate-600">{result}</pre>
      </section>}
    </main>
  );
}
