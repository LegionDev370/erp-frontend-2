import type { SelectOption } from "../components/ui/Select";

export const SALARY_TYPE_OPTIONS: SelectOption[] = [
  { value: "FIXED", label: "Belgilangan", description: "Har oy qat'iy summa" },
  {
    value: "HYBRID",
    label: "Gibrid",
    description: "Asosiy maosh + foiz ulushi",
  },
  { value: "PERCENTAGE", label: "Foizli", description: "Faqat tushumdan foiz" },
  {
    value: "PER_HOUR",
    label: "Soatbay",
    description: "Ishlangan soat bo'yicha",
  },
];
