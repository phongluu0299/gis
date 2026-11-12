import { useMemo, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { CheckCheck, FileKey, Save, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { permissionService } from "@/features/permission/services/permission.service";
import { permissionPageService } from "../services/permission-page.service";
import { AssignmentTree } from "../components/AssignmentTree";
import { buildPageTree, includePageAncestors, togglePageBranch } from "../utils/page-tree";

export default function PermissionPage() {
  const [permissions, setPermissions] = useState<string[]>([]);
  const [pages, setPages] = useState<string[]>([]);
  const [permissionExpanded, setPermissionExpanded] = useState<string[]>([]);
  const [pageExpanded, setPageExpanded] = useState<string[]>([]);
  const [checkedSelection, setCheckedSelection] = useState(false);
  const [savedPages, setSavedPages] = useState<string[]>([]);
  const permissionQuery = useQuery({
    queryKey: ["permission", "get", {}],
    queryFn: () => permissionService.get({}),
  });
  const pageQuery = useQuery({
    queryKey: ["page", "tree"],
    queryFn: async () => {
      const items = await permissionPageService.getPages();
      return { items, nodes: buildPageTree(items) };
    },
  });
  const permissionNodes = useMemo(() => (permissionQuery.data?.data ?? []).map((item) => ({
    value: String(item.permissionID), label: item.permissionName,
  })), [permissionQuery.data]);
  const pageNodes = pageQuery.data?.nodes ?? [];
  const loadError = permissionQuery.error || pageQuery.error;
  const loading = permissionQuery.isPending || pageQuery.isPending;
  const dirty = pages.length !== savedPages.length || pages.some((id) => !savedPages.includes(id));

  const check = useMutation({
    mutationFn: permissionPageService.check,
    onSuccess: (ids) => {
      const available = new Set(pageQuery.data?.items.map((item) => item.pageID));
      if (ids.some((id) => !available.has(id))) {
        setCheckedSelection(false);
        toast.error("Có trang đã gán không nằm trong danh sách page. Vui lòng tải lại danh sách trước khi cập nhật.");
        return;
      }
      const selected = [...new Set(ids.map(String))];
      setPages(includePageAncestors(pageNodes, selected));
      setSavedPages(selected);
      setCheckedSelection(true);
      setPageExpanded(pageQuery.data?.items.map((item) => String(item.pageID)) ?? []);
    },
    onError: (error) => {
      setCheckedSelection(false);
      toast.error(error.message || "Không thể kiểm tra phân quyền trang");
    },
  });
  const update = useMutation({
    mutationFn: permissionPageService.update,
    onSuccess: (_, payload) => {
      setSavedPages(payload.pageIDs.map(String));
      setCheckedSelection(true);
      toast.success("Cập nhật phân quyền trang thành công");
    },
    onError: (error) => toast.error(error.message || "Không thể cập nhật phân quyền trang"),
  });
  const busy = check.isPending || update.isPending;
  const ready = !loading && !loadError && !busy;

  function changePermissions(ids: string[]) {
    setPermissions(ids);
    setPages([]);
    setSavedPages([]);
    setCheckedSelection(false);
    check.reset();
    update.reset();
  }

  return <div className="space-y-6">
    <header>
      <h1 className="text-3xl font-bold text-slate-950">Phân quyền trang</h1>
    </header>

    {loadError && <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
      <span>{loadError.message || "Không thể tải dữ liệu"}</span>
      <Button variant="outline" disabled={permissionQuery.isFetching || pageQuery.isFetching}
        onClick={() => { void permissionQuery.refetch(); void pageQuery.refetch(); }}>Thử lại</Button>
    </div>}

    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
      <section aria-labelledby="permission-tree-heading" className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-indigo-50 p-2 text-indigo-600"><ShieldCheck size={22} /></span>
            <div><h2 id="permission-tree-heading" className="font-semibold text-slate-900">Nhóm quyền</h2>
              <p className="text-xs text-slate-500">Đã chọn {permissions.length} / {permissionNodes.length}</p></div>
          </div>
          <Button variant="outline" disabled={!ready || permissions.length === 0} onClick={() => {
            setCheckedSelection(false);
            check.mutate(permissions.map(Number));
          }}>{check.isPending ? <Spinner /> : <CheckCheck size={16} />}Kiểm tra</Button>
        </div>
        <div className="min-h-80 flex-1 overflow-auto p-5 lg:max-h-[60vh]">
          {permissionQuery.isPending ? <p role="status" className="flex items-center gap-2 text-sm text-slate-500"><Spinner />Đang tải nhóm quyền...</p>
            : permissionNodes.length === 0 ? <p className="text-sm text-slate-500">Chưa có nhóm quyền.</p>
            : <AssignmentTree id="permission-assignment-tree" nodes={permissionNodes} checked={permissions}
              expanded={permissionExpanded} onExpand={setPermissionExpanded} onCheck={changePermissions} disabled={!ready} />}
        </div>
        {/* <p className="border-t border-slate-100 bg-slate-50 px-5 py-4 text-xs leading-5 text-slate-500">Kiểm tra hiển thị hợp các trang của những nhóm quyền đang chọn. Đổi nhóm quyền sẽ xóa lựa chọn trang hiện tại.</p> */}
      </section>

      <section aria-labelledby="page-tree-heading" className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-busy={busy}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-emerald-50 p-2 text-emerald-600"><FileKey size={22} /></span>
            <div><h2 id="page-tree-heading" className="font-semibold text-slate-900">Trang</h2>
              <p className="text-xs text-slate-500">Đã chọn {pages.length} / {pageQuery.data?.items.length ?? 0}</p></div>
          </div>
          <Button disabled={!ready || permissions.length === 0} onClick={() => update.mutate({
            permissionIDs: permissions.map(Number), pageIDs: includePageAncestors(pageNodes, pages).map(Number),
          })}>{update.isPending ? <Spinner /> : <Save size={16} />}Cập nhật</Button>
        </div>
        <div className="min-h-80 flex-1 overflow-auto p-5 lg:max-h-[60vh]">
          {/* {!checkedSelection && !loading && <p role="status" className="mb-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-500">Chọn nhóm quyền để gán trang ngay. Bấm Kiểm tra nếu muốn tải dữ liệu đã lưu thay cho lựa chọn hiện tại.</p>} */}
          {pageQuery.isPending ? <p role="status" className="flex items-center gap-2 text-sm text-slate-500"><Spinner />Đang tải danh sách trang...</p>
            : pageNodes.length === 0 ? <p className="text-sm text-slate-500">Chưa có trang.</p>
            : <AssignmentTree id="page-assignment-tree" nodes={pageNodes} checked={pages} expanded={pageExpanded}
              onExpand={setPageExpanded}
              onCheck={(_, node) => setPages((current) => togglePageBranch(pageNodes, current, node.value, node.checked))}
              disabled={!ready || permissions.length === 0} />}
        </div>
        {/* <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 text-xs leading-5 text-slate-500">
          <p>Cập nhật thay thế danh sách trang của từng nhóm quyền đang chọn bằng các trang được tích. Bỏ tích tất cả để gỡ toàn bộ trang của các nhóm quyền này.</p>
          <p className="mt-1">Tích cha chọn toàn bộ nhánh con; tích con tự chọn các cha. Bỏ tích cha sẽ bỏ toàn bộ nhánh con.</p>
          <p role="status" className="mt-1 font-medium text-indigo-600">{dirty ? "Có thay đổi chưa lưu." : checkedSelection ? "Dữ liệu đã được tải hoặc lưu." : "Có thể chọn trang và cập nhật ngay, không cần kiểm tra trước."}</p>
        </div> */}
      </section>
    </div>
  </div>;
}
