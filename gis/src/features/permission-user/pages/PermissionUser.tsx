import { useMemo, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { CheckCheck, Users, Save, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { permissionService } from "@/features/permission/services/permission.service";
import { permissionUserService } from "../services/permission-user.service";
import { AssignmentTree } from "@/features/permission-page/components/AssignmentTree";
import { userService } from "@/features/user/services/user.service";

export default function PermissionUser() {
  const [users, setUsers] = useState<string[]>([]);
  const [permissions, setPermissions] = useState<string[]>([]);
  const [userExpanded, setUserExpanded] = useState<string[]>([]);
  const [permissionExpanded, setPermissionExpanded] = useState<string[]>([]);
  const [checkedSelection, setCheckedSelection] = useState(false);
  const [savedPermissions, setSavedPermissions] = useState<string[]>([]);
  const userQuery = useQuery({
    queryKey: ["user", "get", {}],
    queryFn: () => userService.get({}),
  });
  const permissionQuery = useQuery({
    queryKey: ["permission", "get", {}],
    queryFn: () => permissionService.get({}),
  });
  const userNodes = useMemo(() => (userQuery.data?.data ?? []).map((item) => ({
    value: String(item.userID), label: `${item.fullName} (${item.userName})`,
  })), [userQuery.data]);
  const permissionNodes = useMemo(() => (permissionQuery.data?.data ?? []).map((item) => ({
    value: String(item.permissionID), label: item.permissionName,
  })), [permissionQuery.data]);
  const loadError = userQuery.error || permissionQuery.error;
  const loading = userQuery.isPending || permissionQuery.isPending;
  const dirty = permissions.length !== savedPermissions.length || permissions.some((id) => !savedPermissions.includes(id));

  const check = useMutation({
    mutationFn: permissionUserService.check,
    onSuccess: (ids) => {
      const available = new Set(permissionQuery.data?.data.map((item) => item.permissionID));
      if (ids.some((id) => !available.has(id))) {
        setCheckedSelection(false);
        toast.error("Có quyền đã gán không nằm trong danh sách quyền. Vui lòng tải lại danh sách trước khi cập nhật.");
        return;
      }
      const selected = [...new Set(ids.map(String))];
      setPermissions(selected);
      setSavedPermissions(selected);
      setCheckedSelection(true);
      setPermissionExpanded(permissionQuery.data?.data.map((item) => String(item.permissionID)) ?? []);
    },
    onError: (error) => {
      setCheckedSelection(false);
      toast.error(error.message || "Không thể kiểm tra phân quyền người dùng");
    },
  });
  const update = useMutation({
    mutationFn: permissionUserService.update,
    onSuccess: (_, payload) => {
      setSavedPermissions(payload.permissionIDs.map(String));
      setCheckedSelection(true);
      toast.success("Cập nhật phân quyền người dùng thành công");
    },
    onError: (error) => toast.error(error.message || "Không thể cập nhật phân quyền người dùng"),
  });
  const busy = check.isPending || update.isPending;
  const ready = !loading && !loadError && !busy;

  function changeUsers(ids: string[]) {
    setUsers(ids);
    setPermissions([]);
    setSavedPermissions([]);
    setCheckedSelection(false);
    check.reset();
    update.reset();
  }

  return <div className="space-y-6">
    <header>
      <h1 className="text-3xl font-bold text-slate-950">Phân quyền người dùng</h1>
    </header>

    {loadError && <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
      <span>{loadError.message || "Không thể tải dữ liệu"}</span>
      <Button variant="outline" disabled={userQuery.isFetching || permissionQuery.isFetching}
        onClick={() => { void userQuery.refetch(); void permissionQuery.refetch(); }}>Thử lại</Button>
    </div>}

    <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
      <section aria-labelledby="user-tree-heading" className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-indigo-50 p-2 text-indigo-600"><Users size={22} /></span>
            <div><h2 id="user-tree-heading" className="font-semibold text-slate-900">Người dùng</h2>
              <p className="text-xs text-slate-500">Đã chọn {users.length} / {userNodes.length}</p></div>
          </div>
          <Button variant="outline" disabled={!ready || users.length === 0} onClick={() => {
            setCheckedSelection(false);
            check.mutate(users.map(Number));
          }}>{check.isPending ? <Spinner /> : <CheckCheck size={16} />}Kiểm tra</Button>
        </div>
        <div className="min-h-80 flex-1 overflow-auto p-5 lg:max-h-[60vh]">
          {userQuery.isPending ? <p role="status" className="flex items-center gap-2 text-sm text-slate-500"><Spinner />Đang tải người dùng...</p>
            : userNodes.length === 0 ? <p className="text-sm text-slate-500">Chưa có người dùng.</p>
            : <AssignmentTree id="user-permission-users" nodes={userNodes} checked={users}
              expanded={userExpanded} onExpand={setUserExpanded} onCheck={changeUsers} disabled={!ready} />}
        </div>
        {/* <p className="border-t border-slate-100 bg-slate-50 px-5 py-4 text-xs leading-5 text-slate-500">Kiểm tra hiển thị hợp các quyền của những người dùng đang chọn. Đổi người dùng sẽ xóa lựa chọn quyền hiện tại.</p> */}
      </section>

      <section aria-labelledby="permission-tree-heading" className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-busy={busy}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-emerald-50 p-2 text-emerald-600"><ShieldCheck size={22} /></span>
            <div><h2 id="permission-tree-heading" className="font-semibold text-slate-900">Nhóm quyền</h2>
              <p className="text-xs text-slate-500">Đã chọn {permissions.length} / {permissionQuery.data?.data.length ?? 0}</p></div>
          </div>
          <Button disabled={!ready || users.length === 0} onClick={() => update.mutate({
            userIDs: users.map(Number), permissionIDs: permissions.map(Number),
          })}>{update.isPending ? <Spinner /> : <Save size={16} />}Cập nhật</Button>
        </div>
        <div className="min-h-80 flex-1 overflow-auto p-5 lg:max-h-[60vh]">
          {/* {!checkedSelection && !loading && <p role="status" className="mb-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-500">Chọn người dùng để gán quyền ngay. Bấm Kiểm tra nếu muốn tải dữ liệu đã lưu thay cho lựa chọn hiện tại.</p>} */}
          {permissionQuery.isPending ? <p role="status" className="flex items-center gap-2 text-sm text-slate-500"><Spinner />Đang tải danh sách quyền...</p>
            : permissionNodes.length === 0 ? <p className="text-sm text-slate-500">Chưa có quyền.</p>
            : <AssignmentTree id="user-permission-permissions" nodes={permissionNodes} checked={permissions} expanded={permissionExpanded}
              onExpand={setPermissionExpanded}
              onCheck={setPermissions}
              disabled={!ready || users.length === 0} />}
        </div>
        {/* <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 text-xs leading-5 text-slate-500">
          <p>Cập nhật thay thế danh sách quyền của từng người dùng đang chọn bằng các quyền được tích. Bỏ tích tất cả để gỡ toàn bộ quyền của các người dùng này.</p>
          <p role="status" className="mt-1 font-medium text-indigo-600">{dirty ? "Có thay đổi chưa lưu." : checkedSelection ? "Dữ liệu đã được tải hoặc lưu." : "Có thể chọn quyền và cập nhật ngay, không cần kiểm tra trước."}</p>
        </div> */}
      </section>
    </div>
  </div>;
}
