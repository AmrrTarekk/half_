import type { TCategory } from "@features/Favorites/types";
import AuctionBody from "./AuctionBody";
import AuctionHeader from "./AuctionHeader";

type props = {
  auction: TAuction;
  category?: TCategory | undefined;
};

function AuctionCard({ auction, category }: props) {
  return (
    <div
      key={auction.id}
      className="group relative bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0px_8px_30px_0px_#4A8E8280] transition-all duration-500 overflow-hidden border border-gray-100/50 "
    >
      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#4A8E82]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"></div>

      <AuctionHeader auction={auction} />

      <AuctionBody auction={auction} category={category} />
    </div>
  );
}

export default AuctionCard;
