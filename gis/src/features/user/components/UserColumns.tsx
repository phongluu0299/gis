import { appDate } from "@/lib/date-time";
import { Button } from "@/components/ui/button";
import type { User, GetUsers } from "../types/user.types";
import type { ColumnDef } from "@tanstack/react-table";
import { GripHorizontal, PencilIcon, KeyIcon, TrashIcon, UserLock } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

type UserColumnActions = {
  onEdit: (id: number) => void;
  onDelete: (row: User) => void;
  onUpdateActive: (id: number, status: boolean) => void;
  onUpdatePassword: (id: number) => void;
};
export const userColumns = ({
  onEdit,
  onDelete,
  onUpdateActive,
  onUpdatePassword,
}: UserColumnActions): ColumnDef<GetUsers>[] => [
  {
    header: "#",
    cell: ({ row }) => row.index + 1,
    meta: {
      width: "5%",
      align: "center",
      alignTd: "center",
    },
  },
  {
    accessorKey: "fullName",
    header: "Tên người dùng",
    meta: {
      width: "12%",
      align: "center",
      alignTd: "start",
    },
  },
  {
    accessorKey: "userName",
    header: "Tài khoản",
    meta: {
      width: "8%",
      align: "center",
      alignTd: "start",
    },
  },
  {
    accessorKey: "email",
    header: "Email",
    meta: {
      width: "15%",
      align: "center",
      alignTd: "start",
    },
  },
  {
    accessorKey: "phone",
    header: "Số điện thoại",
    meta: {
      width: "10%",
      align: "center",
      alignTd: "start",
    },
  },
  {
    accessorKey: "address",
    header: "Địa chỉ",
    meta: {
      width: "15%",
      align: "center",
      alignTd: "start",
    },
  },
  {
    accessorKey: "sex",
    header: "Giới tính",
    meta: {
      width: "5%",
      align: "center",
      alignTd: "start",
    },
    cell: ({ row }) => (row.original.sex === 1 ? "Nam" : "Nữ"),
  },
  {
    accessorKey: "birthDay",
    header: "Ngày sinh",
    meta: {
      width: "10%",
      align: "center",
      alignTd: "start",
    },
    cell: ({ row }) =>
      row.original.birthDay
        ? appDate(row.original.birthDay).format("DD/MM/YYYY")
        : null,
  },
  {
    accessorKey: "active",
    header: "Trạng thái",
    meta: {
      width: "10%",
      align: "center",
      alignTd: "start",
    },
    cell: ({ row }) =>
      row.original.active ? (
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-green-600">
          Hoạt động
        </span>
      ) : (
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-red-600">
          Không hoạt động
        </span>
      ),
  },
  {
    id: "actions",
    header: "Thao tác",
    meta: { width: "10%", align: "center", alignTd: "center" },
    enableSorting: false,
    cell: ({ row }) => (
        <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="xs" variant="outline"><GripHorizontal  /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-auto">
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => onEdit(row.original.userID)}>
            <PencilIcon />
            Chỉnh sửa
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onUpdatePassword(row.original.userID)}>
            <KeyIcon />
            Cập nhật mật khẩu
          </DropdownMenuItem>
           <DropdownMenuItem onClick={() => onUpdateActive(row.original.userID, Boolean(!row.original.active))}>
            <UserLock />
            Cập nhật trạng thái
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => onDelete({
            userID: row.original.userID,
            userName: row.original.userName,
            emplID: "",
            fullName: ""
          })} variant="destructive">
            <TrashIcon />
            Xóa
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
    ),
  },
];
