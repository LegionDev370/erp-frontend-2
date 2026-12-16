import type { SelectOption } from "../components/ui/Select";

export const ROLE_OPTIONS: SelectOption[] = [
  { value: "SUPER_ADMIN", label: "Super admin", dotClass: "bg-rose-500" },
  {
    value: "BRANCH_MANAGER",
    label: "Filial menejeri",
    dotClass: "bg-amber-500",
  },
  { value: "ADMIN", label: "Administrator", dotClass: "bg-indigo-500" },
  { value: "SALES_MANAGER", label: "Sotuv menejeri", dotClass: "bg-sky-500" },
  { value: "TEACHER", label: "O'qituvchi", dotClass: "bg-emerald-500" },
  { value: "ASSISTANT", label: "Assistent", dotClass: "bg-teal-500" },
  { value: "ACCOUNTANT", label: "Buxgalter", dotClass: "bg-violet-500" },
  { value: "DEVELOPER", label: "Dasturchi", dotClass: "bg-slate-500" },
];
