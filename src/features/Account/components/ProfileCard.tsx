import Image from "@components/UI/image";
import { useAppSelector } from "@redux/store";

function ProfileCard() {
  const { user_info } = useAppSelector((state) => state.Login);

  // Get user initials for avatar
  const getUserInitials = (name: string) => {
    if (!name) return "ن";
    const words = name.trim().split(" ");
    if (words.length >= 2) {
      return `${words[0].charAt(0)}.${words[1].charAt(0)}`;
    }
    return `${words[0].charAt(0)}.${words[0].charAt(1) || ""}`;
  };

  return (
    <>
      {/* Profile Section */}
      <div className="bg-white pb-1 mb-8 rounded-b-full md:w-[30vw] mx-auto border-b-[#E9BA3D] border-[3px] ">
        <div className=" p-8 rounded-b-full shadow-[0px_5.54px_27.72px_0px_#B1B1B140]">
          <div className="flex flex-col items-center text-center">
            {/* User Avatar */}
            <div className="relative mb-6">
              {user_info?.logo ? (
                <Image
                  src={user_info.logo}
                  alt={user_info.name || "المستخدم"}
                  className="w-24 h-24 rounded-full object-cover border-2 border-primaryGreen shadow-lg"
                />
              ) : (
                <div className="w-24 h-24 bg-gradient-to-br from-primaryGreen to-primaryGreenDark rounded-full flex items-center justify-center shadow-lg border-4">
                  <span className="text-white font-bold text-2xl capitalize">
                    {getUserInitials(user_info?.name || "")}
                  </span>
                </div>
              )}
            </div>

            {/* User Info */}
            <h2 className="text-2xl font-bold text-gray-800 mb-2 capitalize">
              {user_info?.name}
            </h2>
            <p className="text-gray-600 mb-1">{user_info?.email}</p>
            <p className="text-gray-600 mb-4">{user_info?.phone}</p>

            {/* Account Type Badge */}
            <div className="bg-primaryGreen text-white px-4 py-2 rounded-full text-sm font-medium">
              {user_info?.account_type === "company" ? "شركة" : "مستخدم"}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProfileCard;
