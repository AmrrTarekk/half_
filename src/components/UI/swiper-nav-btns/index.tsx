import { ChevronLeft, ChevronRight } from "lucide-react";
interface NavigationButtonProps {
  swiperRef: React.RefObject<any>;
  className?: string;
}

const Prev = ({ swiperRef, className }: NavigationButtonProps) => {
  return (
    <button
      onClick={() => swiperRef.current?.slidePrev()}
      className={`absolute right-[10%] top-[50%] transform -translate-y-1/2 z-10 w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/80 hover:bg-white transition-all duration-300 flex items-center justify-center shadow-lg ${className}`}
    >
      <ChevronRight className="w-6 h-6 md:w-10 md:h-10 text-primaryGreen" color="#386b62" />
    </button>
  );
};

const Next = ({ swiperRef, className }: NavigationButtonProps) => {
  return (
    <button
      onClick={() => swiperRef.current?.slideNext()}
      className={`absolute left-[10%] top-[50%] transform -translate-y-1/2 z-10 w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/80 hover:bg-white transition-all duration-300 flex items-center justify-center shadow-lg ${className}`}
    >
      <ChevronLeft className="w-6 h-6 md:w-10 md:h-10 text-primaryGreen" color="#386b62" />
    </button>
  );
};

export default { Prev, Next };
