import { cn } from "@lib/utils";
import type { ChangeEvent } from "react";

type Props = {
  type?: string;
  label: string;
  placeholder: string;
  icon: React.ReactNode;
  className?: string;
  error?: string;
  name?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: ChangeEvent<HTMLInputElement>) => void;
  dir?: "rtl";
};

function InputField({
  type = "text",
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
  ...props
}: Props) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className={`flex justify-between items-center border border-primaryGreen rounded-[22px] px-3 py-2 relative ${
          error ? "!border-red-500" : ""
        }`}
      >
        <span className="absolute right-5 top-0 -translate-y-1/2 text-[#1B1B1B] font-medium bg-white px-1 pb-2 rounded-full ">
          {label}
        </span>
        <input
          type={type}
          placeholder={placeholder}
          className={cn(
            `border-none outline-none min-w-[25vw] py-2 rounded-[22px] px-3 ${className}`,
            type === "number" &&
              "[&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield]"
          )}
          dir={dir}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          onWheel={(e) => type === "number" && e.currentTarget.blur()}
          onKeyDown={(e) => {
            if (type === "number" && (e.key === "e" || e.key === "E")) {
              e.preventDefault();
            }
          }}
          {...props}
        />
        {icon && icon}
      </div>
      <p className="text-sm text-red-500 px-3">{error}</p>
    </div>
  );
}

export default InputField;
