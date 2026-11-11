import { ChevronDownIcon, Filter, Search } from "lucide-react";
import { useForm } from "react-hook-form";
import type { ParamGetUsers } from "../types/user.types";
import { Spinner } from "@/components/ui/spinner";

import { Field, FieldLabel } from "@/components/ui/field";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { AppFieldText } from "@/components/comon/AppForm/AppFieldText";
import { AppFieldSelect, type AppFieldOption } from "@/components/comon/AppForm";

type PermissionFilterProps = {
  onSearch: (params: ParamGetUsers) => void;
  isFetching: boolean;

  defaultFilters: ParamGetUsers;
};

const options: AppFieldOption[] = [
  { value: "1", label: "Hoạt động" },
  { value: "0", label: "Không hoạt động" },
];
const PermissionFilter = ({
  onSearch,
  isFetching,
  defaultFilters,
}: PermissionFilterProps) => {
  const { register, handleSubmit } = useForm<ParamGetUsers>({
    defaultValues: defaultFilters,
  });
  return (
    <Collapsible
      className=" rounded-3xl bg-white p-2 
    shadow-[0_16px_40px_rgba(15,23,42,0.06)]"
    >
      <CollapsibleTrigger asChild>
        <Button variant="ghost" className="group w-full">
          <Filter className="h-4 w-4" /> <b>Lọc dữ liệu</b>
          <ChevronDownIcon className="ml-auto group-data-[state=open]:rotate-180" />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <form onSubmit={handleSubmit(onSearch)} className="p-4">

          <div className="grid grid-cols-3 gap-2">
          <AppFieldText label={"Tên người dùng"} {...register("fullName")}></AppFieldText>
          <AppFieldText label={"Tài khoản"} {...register("userName")} placeholder="Tài khoản"></AppFieldText>
          <AppFieldText label={"Mã người dùng"} {...register("emplID")} placeholder="Mã người dùng"></AppFieldText>
          <AppFieldText label={"Email"} {...register("email")} placeholder="Email"></AppFieldText>
          <AppFieldText label={"Số điện thoại"} {...register("phone")} placeholder="Số điện thoại"></AppFieldText>
          <AppFieldSelect label="Trạng thái" options={options} {...register("active")} />
          </div>

          <div className="mt-5 flex justify-end gap-1">
            <button
              type="submit"
              disabled={isFetching}
              className="
        flex h-10 items-center gap-2 rounded-xl
        bg-(--color-primary) px-4 text-[13px]
        font-medium text-white transition
        hover:opacity-90
        cursor-pointer
      "
            >
              <Search className="h-4 w-4" />
              {isFetching && <Spinner className="h-4 w-4" />} Tìm kiếm
            </button>
          </div>
        </form>
      </CollapsibleContent>
    </Collapsible>
  );
};

export default PermissionFilter;
