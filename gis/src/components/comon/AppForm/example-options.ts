import type { AppFieldLoadOptions } from "./AppFieldAsyncCombobox";

const options = Array.from({ length: 60 }, (_, index) => ({
  value: String(index + 1),
  label: `Đơn vị ${String(index + 1).padStart(2, "0")}`,
}));

// Giả lập API phân trang để thử tìm kiếm, cuộn tải thêm và hủy request trong trang mẫu.
export const loadExampleOptions: AppFieldLoadOptions = async ({ search, cursor, signal }) => {
  signal.throwIfAborted();
  await new Promise<void>((resolve, reject) => {
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    }, 250);
    signal.addEventListener("abort", onAbort, { once: true });
  });
  signal.throwIfAborted();
  const filtered = options.filter((option) => option.label.toLocaleLowerCase("vi").includes(search.toLocaleLowerCase("vi")));
  const start = Number(cursor ?? 0);
  const end = start + 15;
  return { options: filtered.slice(start, end), nextCursor: end < filtered.length ? end : null };
};
