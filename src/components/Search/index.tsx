import { HOME_ROUTES } from "@routes/routes";
import { useState } from "react";
import { FiSearch, FiSliders } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

type Props = {
  className?: string;
  placeholder?: string;
};

function Search({ className, placeholder }: Props) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const handleSearch = () => {
    navigate(`${HOME_ROUTES.search}?q=${search.trim()}`);
  };
  const onKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && search.trim().length > 0) {
      handleSearch();
    }
  };
  return (
    <div
      className={`flex items-center bg-[#4A8E820D] rounded-[18px] h-full w-full px-4 shadow-inner ${className}`}
    >
      <FiSearch
        className="text-primaryGreenLight ml-2 min-w-[22px] flex-shrink-0"
        size={22}
      />
      <input
        type="text"
        className="bg-transparent flex-1 outline-none px-2 text-right placeholder:text-gray-400 min-w-[0px] w-full md-min-w-auto md:w-auto"
        placeholder={placeholder}
        dir="rtl"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyUp={onKeyUp}
      />
      <FiSliders
        className="text-primaryGreenLight mr-2 min-w-[22px] flex-shrink-0"
        size={20}
        onClick={handleSearch}
      />
    </div>
  );
}

export default Search;
