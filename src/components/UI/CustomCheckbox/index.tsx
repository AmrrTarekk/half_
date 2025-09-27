import React from "react";

interface CustomCheckboxProps {
    id: string;
    name: string;
    checked: boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
    className?: string;
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
    id,
    name,
    checked,
    onChange,
    onBlur,
    className = "",
}) => {
    return (
        <div className={`relative ${className}`}>
            <input
                type="checkbox"
                id={id}
                name={name}
                checked={checked}
                onChange={onChange}
                onBlur={onBlur}
                className="sr-only"
            />
            <label
                htmlFor={id}
                className={`cursor-pointer inline-flex items-center justify-center w-5 h-5 rounded border-2 transition-all duration-200 ${checked
                        ? "bg-primaryGreen border-primaryGreen"
                        : "bg-white border-gray-300 hover:border-primaryGreen"
                    }`}
            >
                {checked && (
                    <svg
                        width="12"
                        height="9"
                        viewBox="0 0 12 9"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="text-white"
                    >
                        <path
                            d="M1 4.5L4.5 8L11 1"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                )}
            </label>
        </div>
    );
};

export default CustomCheckbox; 