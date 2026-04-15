"use client";

import { Textarea } from "@/components/ui/textarea";


export const CustomTextarea = ({
  label,
  placeholder,
  rows = 3,
  ...props
}: any) => {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-slate-700">
        {label}
      </label>

      <Textarea
        {...props}
        rows={rows}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[hsl(199,89%,48%)]/20 resize-none"
      />
    </div>
  );
};