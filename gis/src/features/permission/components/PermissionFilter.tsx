import { ChevronDownIcon, Filter, Search } from "lucide-react";
import { useForm } from "react-hook-form";
import type { ParamListPermission } from "../types/permission.types";
import { Spinner } from "@/components/ui/spinner";

import { Field, FieldLabel } from "@/components/ui/field";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { AppFieldText } from "@/components/comon/AppForm/AppFieldText";

type PermissionFilterProps = {
  onSearch: (params: ParamListPermission) => void;
  isFetching: boolean;

  defaultFilters: ParamListPermission;
};

const PermissionFilter = ({
  onSearch,
  isFetching,
  defaultFilters,
}: PermissionFilterProps) => {
  const { register, handleSubmit } = useForm<ParamListPermission>({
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

          <div className="grid grid-cols-2 gap-2">
          <AppFieldText label={"Tên quyền"} {...register("permissionName")} placeholder="Tên quyền"></AppFieldText>
          <AppFieldText label={"Mô tả"} {...register("description")} placeholder="Mô tả"></AppFieldText>
 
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
