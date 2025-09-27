import React from "react";

function CustomDisplayBox({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-[5vw] md:mx-[12vw] bg-white border border-[#ECBE40] rounded-[20px] p-8 shadow-md ${className}`}
    >
      {children}
    </div>
  );
}

export default CustomDisplayBox;
