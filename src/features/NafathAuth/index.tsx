import { useState } from "react";
import LoginNafath from "./components/LoginNafath";
import CheckNumberNafath from "./components/CheckNumberNafath";


const NafathAuth = ({ type }: { type: "adv" | "auction" }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [view, setView] = useState<"login" | "check">("login");
    const [data, setData] = useState<any>(null);


    return (
        <>
            <div className="rounded-lg bg-gray-50 flex flex-col mx-auto max-w-md my-[10vh]">
                {/* Header */}
                <div className="bg-primaryGreen text-white py-4 px-4 shadow-md rounded-t-lg">
                    <div className="max-w-md mx-auto">
                        <h1 className="text-xl font-bold text-center">النفاذ الوطني</h1>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-4">
                    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6 mt-6">
                        {view === "login" ? (
                            <LoginNafath
                                setData={setData}
                                isLoading={isLoading}
                                setIsLoading={setIsLoading}
                                setView={setView}
                                type={type}
                            />
                        ) : (
                            <CheckNumberNafath data={data} isLoading={isLoading} setIsLoading={setIsLoading} setView={setView} type={type} />
                        )}
                    </div>
                </div>
            </div>

        </>
    );
};

export default NafathAuth;
