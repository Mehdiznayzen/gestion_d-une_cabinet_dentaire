"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CustomSelectProps } from "@/types";

export const CustomSelect = ({
  label,
  placeholder,
  options,
  value,
  onValueChange,
}: CustomSelectProps) => {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-slate-700">
        {label}
      </label>

      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className="w-full bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-[hsl(199,89%,48%)]/20">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};