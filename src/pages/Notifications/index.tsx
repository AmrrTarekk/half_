import CustomDisplayBox from "@components/CustomDisplayBox";
import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import { useNotifications } from "@features/Notifications/hooks/useNotifications";
import HelmetContainer from "@HOC/HelmetContainer";
import PlaceholderPages from "@HOC/PlaceholderPages";
import { HOME_ROUTES } from "@routes/routes";
import {
  FiBell,
  FiMessageCircle,
  FiHome,
  FiHeart,
  FiDollarSign,
} from "react-icons/fi";
import { Link } from "react-router-dom";

// Helper function to get notification icon and color based on content
const getNotificationStyle = (title: string, message: string) => {
  const titleLower = title?.toLowerCase() || "";
  const messageLower = message?.toLowerCase() || "";

  if (
    titleLower.includes("دردش") ||
    titleLower.includes("رسال") ||
    messageLower.includes("رسال")
  ) {
    return {
      icon: <FiMessageCircle className="w-5 h-5" />,
      gradient: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    };
  }
  if (
    titleLower.includes("عقار") ||
    titleLower.includes("إعلان") ||
    messageLower.includes("عقار")
  ) {
    return {
      icon: <FiHome className="w-5 h-5" />,
      gradient: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    };
  }
  if (titleLower.includes("مفضل") || messageLower.includes("مفضل")) {
    return {
      icon: <FiHeart className="w-5 h-5" />,
      gradient: "from-pink-500 to-pink-600",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-200",
    };
  }
  if (
    titleLower.includes("سعر") ||
    titleLower.includes("مزاد") ||
    messageLower.includes("مزاد")
  ) {
    return {
      icon: <FiDollarSign className="w-5 h-5" />,
      gradient: "from-amber-500 to-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
    };
  }

  return {
    icon: <FiBell className="w-5 h-5" />,
    gradient: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
  };
};

// Helper function to get user initials from name
const getUserInitials = (name: string) => {
  if (!name) return "ن";
  const words = name.trim().split(" ");
  if (words.length >= 2) {
    return words[0].charAt(0) + words[1].charAt(0);
  }
  return words[0].charAt(0) + (words[0].charAt(1) || "");
};

// Helper function to format time ago
const getTimeAgo = (dateString: string) => {
  const now = new Date();
  const notificationDate = new Date(dateString);
  const diffInMs = now.getTime() - notificationDate.getTime();
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInHours < 1) return "الآن";
  if (diffInHours < 24) return `قبل ${diffInHours} ساعة`;
  if (diffInDays < 7) return `قبل ${diffInDays} يوم`;
  return notificationDate.toLocaleDateString("ar-SA");
};

// Notification Item Component
const NotificationItem = ({
  notification,
}: {
  notification: TNotification;
}) => {
  const isRead = notification.unseen === 0;
  const notificationStyle = getNotificationStyle(
    notification.title,
    notification.message
  );
  const userInitials = getUserInitials(notification.message || "مستخدم");

  return (
    <div
      className={`group relative bg-white rounded-2xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer ${
        !isRead
          ? `${notificationStyle.bgColor} ${notificationStyle.borderColor} shadow-sm`
          : "border-gray-100 hover:border-gray-200"
      }`}
    >
      {/* Unread indicator dot */}
      {!isRead && (
        <div className="absolute top-4 right-4 w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-lg"></div>
      )}

      <div className="p-5">
        <div className="flex items-start gap-4">
          {/* Avatar with icon overlay */}
          <div className="relative flex-shrink-0">
            <div
              className={`w-14 h-14 bg-gradient-to-br ${notificationStyle.gradient} rounded-2xl flex items-center justify-center shadow-lg`}
            >
              <span className="text-white font-bold text-lg">
                {userInitials}
              </span>
            </div>
            {/* Icon overlay */}
            <div
              className={`absolute -bottom-1 -right-1 w-8 h-8 bg-gradient-to-br ${notificationStyle.gradient} rounded-xl flex items-center justify-center text-white shadow-md border-2 border-white`}
            >
              {notificationStyle.icon}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="text-lg font-bold text-gray-900 leading-tight">
                {notification.title || "الدردشة"}
              </h3>
              <span className="text-xs text-gray-500 font-medium whitespace-nowrap">
                {getTimeAgo(notification.created_at)}
              </span>
            </div>

            <p className="text-gray-700 text-sm leading-relaxed mb-3 line-clamp-2">
              {notification.message || "علي عبدالله"}
            </p>

            {/* Status badge */}
            <div className="flex items-center justify-between">
              <span
                className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  isRead
                    ? "bg-green-100 text-green-800 border border-green-200"
                    : "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-sm"
                }`}
              >
                {isRead ? "✓ مقروءة" : "● غير مقروء"}
              </span>

              {/* Hover action */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <button className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-colors">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function Notifications() {
  const { data: notifications, isLoading, error } = useNotifications();
  const unreadCount =
    notifications?.data?.filter((n) => n.unseen !== 0).length || 0;

  return (
    <HelmetContainer title={"الإشعارات"}>
      <PlaceholderPages loading={isLoading} error={error}>
        <div className="flex flex-col gap-[5dvh] w-full h-full">
          <BreadCrumbUI
            path={[{ label: "الإشعارات", href: HOME_ROUTES.notifications }]}
          />

          <CustomDisplayBox>
            {notifications?.data?.length ? (
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-br from-[#BD9833] to-[#D4A853] rounded-2xl shadow-lg">
                      <FiBell className="text-2xl text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900">
                        الإشعارات
                      </h2>
                      <p className="text-gray-600 text-sm">
                        {notifications.data.length} إشعار • {unreadCount} غير
                        مقروء
                      </p>
                    </div>
                  </div>

                  {unreadCount > 0 && (
                    <button className="px-4 py-2 text-sm text-[#BD9833] hover:text-white hover:bg-[#BD9833] border border-[#BD9833] rounded-xl transition-all duration-200 font-medium">
                      تعليم الكل كمقروء
                    </button>
                  )}
                </div>

                {/* Notifications List */}
                <div className="space-y-4">
                  {notifications.data.map((notification) => (
                    <NotificationItem
                      key={notification.id}
                      notification={notification}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 px-4">
                <div className="relative mb-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center">
                    <FiBell className="w-12 h-12 text-gray-400" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">0</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  لا توجد إشعارات بعد
                </h3>
                <p className="text-gray-500 text-center max-w-md leading-relaxed">
                  ستظهر هنا جميع الإشعارات المهمة حول نشاطك في المنصة، المحادثات
                  الجديدة، والتحديثات على إعلاناتك
                </p>

                <div className="mt-8 flex gap-3">
                  <Link
                    to={HOME_ROUTES.cities}
                    className="px-6 py-3 bg-gradient-to-r from-[#BD9833] to-[#D4A853] text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium"
                  >
                    استكشاف العقارات
                  </Link>
                </div>
              </div>
            )}
          </CustomDisplayBox>
        </div>
      </PlaceholderPages>
    </HelmetContainer>
  );
}

export default Notifications;
