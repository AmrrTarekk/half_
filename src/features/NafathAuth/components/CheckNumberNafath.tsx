import { useEffect, useState, } from "react";
import { useNavigate } from "react-router-dom";
import useWebSocket from "react-use-websocket";
import { FiCheck } from "react-icons/fi";
import { useToast } from "@hooks/useToast";
import { COMPANY_ROUTES, HOME_ROUTES } from "@routes/routes";

type CheckNumberNafathProps = {
    data: any;
    isLoading: boolean;
    setIsLoading: (isLoading: boolean) => void;
    setView: (view: "login" | "check") => void;
    type: "adv" | "auction";
}

const CheckNumberNafath = ({ data, isLoading, setView, type }: CheckNumberNafathProps) => {
    const navigate = useNavigate();
    const { SuccessToast, ErrorToast } = useToast();

    const [timeLeft, setTimeLeft] = useState(60);
    console.log(data?.random, "random")
    console.log(data?.transId, "transId")

    // WebSocket configuration
    const websocketUrl = "wss://admin.halfc.sa:443/app/4dcbb5aecaa5f7a7e6c1?protocol=7&client=js&version=4.3.1&flash=true";
    const channel = data?.transId ? `chat_nafath_${data.transId}` : null;

    const { sendMessage } = useWebSocket(websocketUrl, {
        onOpen: () => {
            console.log("WebSocket connected");

            // Subscribe to the channel once connected
            if (channel) {
                const subscribeMessage = {
                    event: 'pusher:subscribe',
                    data: {
                        channel: channel
                    }
                };
                sendMessage(JSON.stringify(subscribeMessage));
                console.log(`Subscribing to channel: ${channel}`);
            }
        },
        onMessage: (message) => {
            console.log("Received message:", message.data);

            try {
                const parsedMessage = JSON.parse(message.data);
                console.log("Parsed message:", parsedMessage);

                // Handle different event types
                if (parsedMessage.event === 'pusher:subscription_succeeded') {
                    console.log(`Successfully subscribed to channel: ${parsedMessage.channel}`);
                } else if (parsedMessage.event === 'nafath.verified') {
                    console.log("Nafath verification received!");

                    // Parse and decode the data field
                    if (parsedMessage.data) {
                        try {
                            const decodedData = JSON.parse(parsedMessage.data);
                            console.log("Decoded data object:", decodedData);

                            if (decodedData.message) {
                                SuccessToast({
                                    message: decodedData.message,
                                });
                            }
                            localStorage?.setItem("nafath_verified", "true");
                            navigate(type === "adv" ? COMPANY_ROUTES.addAdvertisement : COMPANY_ROUTES.addAuction);
                        } catch (dataParseError) {
                            ErrorToast({
                                message: "فشل في التحقق",
                            });
                            console.error("Error parsing data field:", dataParseError);
                        }
                    }

                }
            } catch (error) {
                console.error("Error parsing message:", error);
            }
        },
        onError: (error) => {
            console.error("WebSocket error:", error);
        },
        shouldReconnect: () => true,
        reconnectAttempts: 5,
        reconnectInterval: 3000,
    });




    // Timer countdown
    useEffect(() => {
        if (timeLeft > 0) {
            const timer = setTimeout(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
            return () => clearTimeout(timer);
        } else {
            // Time expired
            SuccessToast({
                message: "انتهت المهلة",
            });

            setTimeout(() => {
                navigate(HOME_ROUTES.home);
            }, 2000);
        }
    }, [timeLeft, navigate, SuccessToast]);



    return (
        <div className="flex flex-col items-center space-y-6 p-6">
            {/* Check icon */}
            <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center shadow-lg">
                <FiCheck className="text-purple-400 text-4xl" />
            </div>

            {/* Title */}
            <h2 className="text-lg font-bold text-gray-800 text-center">
                تم إرسال طلب تفعيل نفاذ
            </h2>

            {/* Instructions container */}
            <div className="bg-gray-200 rounded-lg p-4 w-full max-w-md space-y-4">
                <p className="text-sm font-bold text-gray-600 text-center leading-relaxed">
                    لإكمال عملية التحقق يرجى الدخول إلى تطبيق نفاذ واختيار الرمز
                </p>

                {/* Number display */}
                <div className="bg-green-100 rounded-lg p-6 text-center">
                    <div className="text-2xl font-bold text-green-800">
                        {data?.random || "****"}
                    </div>
                </div>

                {/* Timer */}
                <div className="flex items-center justify-center space-x-2 text-sm">
                    <span className="text-gray-600 font-bold">الوقت المتبقي:</span>
                    <span className="text-gray-600 font-bold">{timeLeft}</span>
                </div>
            </div>

            {/* Loading state */}
            {isLoading && (
                <div className="flex items-center justify-center space-x-2">
                    <div className="w-4 h-4 border-2 border-primaryGreen border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-gray-600">جاري التحقق...</span>
                </div>
            )}

            {/* Back button */}
            <button
                onClick={() => setView("login")}
                className="text-primaryGreen hover:text-primaryGreen/80 font-medium text-sm underline"
                disabled={isLoading}
            >
                العودة إلى إدخال رقم الهوية
            </button>
        </div>
    );
};

export default CheckNumberNafath; 