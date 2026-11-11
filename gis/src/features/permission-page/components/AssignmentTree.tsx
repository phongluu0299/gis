import CheckboxTree from "react-checkbox-tree";
import { ChevronDown, ChevronRight, ChevronsDown, ChevronsUp } from "lucide-react";
import type { PageTreeNode } from "../utils/page-tree";
import "react-checkbox-tree/lib/react-checkbox-tree.css";
import "./assignment-tree.css";

type Props = {
  id: string;
  nodes: PageTreeNode[];
  checked: string[];
  expanded: string[];
  onCheck: (values: string[], node: { value: string; checked: boolean }) => void;
  onExpand: (values: string[]) => void;
  disabled?: boolean;
};

export function AssignmentTree(props: Props) {
  return <div className="assignment-tree">
    <CheckboxTree {...props} nativeCheckboxes checkModel="all" noCascade
      showNodeIcon={false} showExpandAll
      lang={{ expandAll: "Mở rộng tất cả", collapseAll: "Thu gọn tất cả", expandNode: "Mở rộng", collapseNode: "Thu gọn" }}
      icons={{ expandClose: <ChevronRight size={16} />, expandOpen: <ChevronDown size={16} />,
        expandAll: <ChevronsDown size={16} />, collapseAll: <ChevronsUp size={16} /> }} />
  </div>;
}
