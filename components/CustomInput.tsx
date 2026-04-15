"use client";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export const CustomInput = ({
  label,
  icon,
  className,
  ...props
}: any) => {
  return (
    <div className="space-y-2">
      <label className="text-[12px] font-semibold text-slate-700">
        {label}
      </label>

      <div className="relative">
        {
          icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              {icon}
            </div>
          )
        }

        <Input
          {...props}
          className={cn(
            "bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-[hsl(199,89%,48%)]/20 pl-10",
            icon ? "pl-10" : "",
            className
          )}
        />
      </div>
    </div>
  );
};