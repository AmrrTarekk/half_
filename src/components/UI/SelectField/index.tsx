import { cn } from "@lib/utils";
import { ChevronDownIcon } from "lucide-react";

export interface SelectOption {
  value: string | number;
  label: string;
}

type Props = {
  label: string;
  placeholder: string;
  icon: React.ReactNode;
  className?: string;
  error?: string;
  name?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLSelectElement>) => void;
  options: SelectOption[];
  disabled?: boolean;
  labelClassName?: string;
};

function SelectField({
  label,
  placeholder,
  icon,
  className,
  error,
  name,
  value,
  onChange,
  onBlur,
  options,
  disabled = false,
  labelClassName,
  ...props
}: Props) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className={`flex justify-between items-center border border-primaryGreen rounded-[22px] px-3 py-2 relative ${error ? "!border-red-500" : ""
          } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        <span className={cn("absolute right-5 top-0 -translate-y-1/2 text-[#1B1B1B] font-medium bg-white px-1 pb-2 rounded-full", labelClassName)}>
          {label}
        </span>
        <div className="relative flex-1">
          <select
            name={name}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            disabled={disabled}
            className={cn(
              `border-none outline-none w-full py-2 rounded-[22px] px-3 bg-transparent appearance-none ${className}`
            )}
            {...props}
          >
            <option value="" disabled>
              {placeholder}
            </option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
        </div>
        {icon && icon}
      </div>
      <p className="text-sm text-red-500 px-3">{error}</p>
    </div>
  );
}

export default SelectField;
