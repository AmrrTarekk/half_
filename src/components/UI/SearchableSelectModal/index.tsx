import { useState, useEffect, useCallback } from "react";
import { HiX, HiSearch, HiChevronDown } from "react-icons/hi";
import useFetchData from "@hooks/useFetchData";
import type { TCreateAdvFormData } from "@features/Company/AddAdvertisement/types";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import Spinner from "../Spinner";

type Option =
  | {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    logo: string;
  }
  | {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
  };

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (option: any) => void;
  options?: Option[] | any;
  selectedOption?: Option;
  title: string;
  placeholder: string;
  type: "city" | "neighbourhood";
  cityId?: string;
  startPage?: number;
};

type PopulatedOption = TCreateAdvFormData & {
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
};

function SearchableSelectModal({
  isOpen,
  onClose,
  onSelect,
  options = [],
  selectedOption,
  title,
  placeholder,
  type,
  cityId,
  startPage = 2,
}: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(2);
  const [loading, setLoading] = useState(false);

  const { data, loading: loadingFetchingData } = useFetchData<PopulatedOption>(
    type === "city"
      ? `/getCitiesPaginated?page=${startPage}`
      : `/neighbourhoods/by-city/${cityId}?page=${startPage}`
  );

  const [allOptions, setAllOptions] = useState<Option[]>([]);

  useEffect(() => {
    setAllOptions(
      type === "city"
        ? [...options, ...(data?.cities || [])]
        : [...(data?.neighbourhoods || [])]
    );
  }, [type, data, options]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(
    (() => {
      let timeoutId: NodeJS.Timeout;
      return (query: string) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(async () => {
          if (query.trim() === "") {
            setAllOptions(
              type === "city"
                ? [...options, ...(data?.cities || [])]
                : [...(data?.neighbourhoods || [])]
            );
          } else {
            if (type === "city") {
              // API search for cities
              try {
                const response = await axiosDefaultRow.get(
                  `/getCitiesPaginated?page=1&search=${query}`
                );
                setAllOptions(response.data.cities);
              } catch (error) {
                console.error("Search error:", error);
              }
            } else {
              // Local search for neighbourhoods
              const allNeighbourhoods = data?.neighbourhoods || [];
              const filteredNeighbourhoods = allNeighbourhoods.filter(
                (neighbourhood) =>
                  neighbourhood.name.toLowerCase().includes(query.toLowerCase())
              );
              setAllOptions(filteredNeighbourhoods);
            }
          }
        }, 300); // 300ms delay
      };
    })(),
    [options, data?.cities, data?.neighbourhoods, type]
  );

  const loadMore = async () => {
    if (loading || !data?.pagination || page >= data.pagination.last_page)
      return;

    setLoading(true);
    try {
      const nextPage = page + 1;
      const response = await axiosDefaultRow.get(
        `${type === "city"
          ? "/getCitiesPaginated"
          : `/neighbourhoods/by-city/${cityId}`
        }?page=${nextPage}`
      );

      setAllOptions((prev) => [
        ...prev,
        ...(type === "city"
          ? response.data.cities.filter((city: any) => city.id !== selectedOption?.id)
          : response.data.neighbourhoods),
      ]);
      setPage(nextPage);
    } catch (error) {
      console.error("Load more error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    debouncedSearch(searchQuery);
  }, [searchQuery, debouncedSearch]);

  const hasMorePages = data?.pagination && page < data.pagination.last_page;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 top-20 bg-black bg-opacity-50 z-[1000] flex items-center justify-center p-4">
      <div className="bg-white rounded-[22px] p-6 w-full max-w-md mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-[#1B1B1B]">{title}</h3>
          <HiX size={24} className="cursor-pointer" onClick={onClose} />
        </div>

        <div className="relative mb-4">
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <HiSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            className="w-full pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primaryGreen focus:border-primaryGreen"
            placeholder={placeholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            dir="rtl"
          />
        </div>

        <div className="max-h-[300px] overflow-y-auto">
          {loadingFetchingData ? (
            <div className="h-[20dvh] flex justify-center items-center">
              <Spinner color="primaryGreen" />
            </div>
          ) : allOptions.length > 0 ? (
            <div className="space-y-2">
              {allOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => {
                    onSelect(option);
                    onClose();
                  }}
                  className={`w-full text-right p-3 rounded-lg transition-colors ${selectedOption?.id === option.id
                    ? "bg-primaryGreen text-white"
                    : "hover:bg-gray-100"
                    }`}
                >
                  {option.name}
                </button>
              ))}

              {/* Load More Button */}
              {hasMorePages && searchQuery.trim() === "" && (
                <button
                  onClick={loadMore}
                  disabled={loading}
                  className="w-full p-3 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-gray-300 border-t-primaryGreen rounded-full animate-spin"></div>
                  ) : (
                    <HiChevronDown className="text-gray-500" size={20} />
                  )}
                  <span>تحميل المزيد</span>
                </button>
              )}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-4">لا توجد نتائج</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchableSelectModal;
