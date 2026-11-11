# AppForm

Các trường có chung label, dấu bắt buộc, mô tả, thông báo lỗi và theme trắng/indigo.
Text/Textarea cũ vẫn giữ cách dùng trước đây; bổ sung prop `description`.

## Xem thử

Chạy `npm run dev`, mở `/app-form-preview.html` trên địa chỉ Vite.
`AppFormExample.tsx` chứa form React Hook Form hoàn chỉnh, không gửi dữ liệu tới API.
Phần đơn vị dùng dữ liệu giả lập 60 mục, mỗi trang 15 mục.
Preview có QueryClientProvider riêng; không thay route hay provider của ứng dụng.

## Các component

Import từ `@/components/comon/AppForm` hoặc từng file.

| Component | Dữ liệu / cách dùng |
| --- | --- |
| AppFieldText, AppFieldTextArea | Chuỗi, register |
| AppFieldEmail, AppFieldTel, AppFieldUrl, AppFieldSearch, AppFieldPassword | Chuỗi, register |
| AppFieldNumber, AppFieldRange | register với valueAsNumber: true nếu cần number |
| AppFieldDate | Chuỗi YYYY-MM-DD |
| AppFieldMonth | Chuỗi YYYY-MM |
| AppFieldWeek | Chuỗi YYYY-Www |
| AppFieldTime | Chuỗi HH:mm hoặc HH:mm:ss tùy step |
| AppFieldDateTime | Chuỗi ngày giờ địa phương YYYY-MM-DDTHH:mm |
| AppFieldColor | Chuỗi màu #rrggbb |
| AppFieldFile | FileList, register; hỗ trợ accept và multiple |
| AppFieldCheckbox, AppFieldSwitch | boolean, register; hoặc checked/onChange |
| AppFieldRadioGroup | Chuỗi; register hoặc value/onChange |
| AppFieldCheckboxGroup | Mảng string, Controller với value/onValueChange |
| AppFieldSelect | Native select; register, hỗ trợ multiple |
| AppFieldCombobox | Tìm kiếm trong options đã có; Controller, value là option hoặc null |
| AppFieldMultiSelect | Nhiều lựa chọn có tìm kiếm; Controller, value là mảng option |
| AppFieldAsyncCombobox | Tìm trên server và cuộn tải trang tiếp; hỗ trợ isMulti |

Ngày/tháng/giờ dùng bộ chọn gốc của trình duyệt, nên popup có thể khác nhau giữa thiết bị.
DateTime không tự chuyển múi giờ. Cần thống nhất cách đổi sang UTC ở nơi xử lý dữ liệu.
Trường Number rỗng có thể thành NaN với valueAsNumber; kiểm tra bằng schema/rules.
File không nhận value/defaultValue; đặt lại qua form.reset().
Không có wrapper cho hidden, submit/reset/button/image: dùng input ẩn hoặc Button sẵn có.

## Props dùng chung

- `label`, `required`, `disabled`, `id`
- `description`: mô tả được nối vào aria-describedby
- `error`: object có message, truyền trực tiếp errors.tenTruong hoặc fieldState.error
- `fieldClassName`: bố cục của cả trường; `className`: giao diện control
- Các props gốc như name, ref, onBlur, min, max, step, readOnly... được giữ ở control tương ứng.
- `options`: mảng `{ value: string, label: string, disabled?: boolean }`.
- CheckboxGroup required chỉ hiển thị yêu cầu; dùng rules/schema để kiểm tra chọn ít nhất một mục.
- Với noValidate, min/max/required chỉ có tác dụng validation khi cũng cấu hình rules/schema.
- Khi dùng fieldset disabled, truyền thêm disabled cho combobox để khóa cả menu tùy chỉnh.

## Input thường

```tsx
<AppFieldNumber
  label="Số lượng"
  required
  min={1}
  error={errors.quantity}
  {...register("quantity", {
    valueAsNumber: true,
    required: "Vui lòng nhập số lượng",
    min: { value: 1, message: "Số lượng phải từ 1" },
  })}
/>
```

## Combobox với giá trị ID trong form

```tsx
<Controller
  name="cityId"
  control={control}
  render={({ field, fieldState }) => (
    <AppFieldCombobox
      label="Thành phố"
      options={cities}
      name={field.name}
      ref={field.ref}
      onBlur={field.onBlur}
      error={fieldState.error}
      value={cities.find(option => option.value === field.value) ?? null}
      onChange={option => field.onChange(option?.value ?? "")}
      isClearable
    />
  )}
/>
```

## Combobox tìm API và cuộn tải thêm

Ứng dụng cần có QueryClientProvider (dự án đã có).
Component gọi `loadOptions({ search, cursor, signal })`:
- Trang đầu cursor là null.
- Trả `{ options: AppFieldOption[], nextCursor?: string | number | null }`.
- nextCursor null/undefined nghĩa là hết trang; số 0 vẫn là cursor hợp lệ.
- Service chịu trách nhiệm map response API và throw lỗi.
- Chuyển signal vào axios/fetch để hủy request cũ.
- queryKey phải duy nhất cho nguồn dữ liệu và chứa các bộ lọc phụ thuộc.
- Giá trị chọn là option object; với isMulti là mảng option.
  Điều này giữ được label cả khi mục chọn không nằm trong trang đang tải.

Ví dụ dưới đây giả định backend có endpoint và response như khai báo; đổi theo API thực tế:

```ts
import type { AppFieldLoadOptions } from "@/components/comon/AppForm";
import { axiosClient } from "@/lib/axios";
import type { Result } from "@/types/basetype";

type UnitPage = {
  items: { id: number; name: string }[];
  nextCursor?: string | null;
};

export const loadUnits: AppFieldLoadOptions = async ({ search, cursor, signal }) => {
  const { data: result } = await axiosClient.get<Result<UnitPage>>("/units/options", {
    params: { search, cursor, limit: 20 },
    signal,
  });
  if (result.code >= 400) {
    throw new Error(result.message || "Không thể tải đơn vị");
  }
  return {
    options: result.data.items.map(item => ({
      value: String(item.id),
      label: item.name,
    })),
    nextCursor: result.data.nextCursor,
  };
};
```

```tsx
// defaultValues.unit = null; kiểu form: AppFieldOption | null
<Controller
  name="unit"
  control={control}
  render={({ field, fieldState }) => (
    <AppFieldAsyncCombobox
      label="Đơn vị"
      queryKey={["units", parentId]}
      loadOptions={loadUnits}
      debounceMs={300}
      name={field.name}
      ref={field.ref}
      onBlur={field.onBlur}
      value={field.value}
      onChange={field.onChange}
      error={fieldState.error}
      isClearable
    />
  )}
/>
```

Khi parentId đổi, nơi gọi cần xóa lựa chọn con nếu nó không còn hợp lệ.
Nếu loadUnits phụ thuộc parentId, truyền parentId vào request trong service/callback.
Để chọn nhiều, dùng `AppFieldAsyncCombobox<true> isMulti`, defaultValues là [].
