import { cn } from "@lib/utils";
import type { ChangeEvent } from "react";

type Props = {
  label: string;
  placeholder: string;
  icon: React.ReactNode;
  className?: string;
  error?: string;
  name?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  dir?: "rtl";
  rows?: number;
};

function TextAreaField({
  label,
  placeholder,
  icon,
  className,
  error,
  name,
  value,
  onChange,
  onBlur,
  dir,
  rows = 4,
  ...props
}: Props) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className={`flex justify-between items-start border border-primaryGreen rounded-[22px] px-3 py-2 relative ${
          error ? "!border-red-500" : ""
        }`}
      >
        <span className="absolute right-5 top-0 -translate-y-1/2 text-[#1B1B1B] font-medium bg-white px-1 pb-2 rounded-full">
          {label}
        </span>
        <textarea
          placeholder={placeholder}
          className={cn(
            `border-none outline-none min-w-[25vw] py-2 rounded-[22px] px-3 resize-none flex-1 ${className}`
          )}
          dir={dir}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          rows={rows}
          {...props}
        />
        <div className="mt-2">{icon && icon}</div>
      </div>
      <p className="text-sm text-red-500 px-3">{error}</p>
    </div>
  );
}

export default TextAreaField;
