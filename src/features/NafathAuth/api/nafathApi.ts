import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { AUTH_API } from "@utils/apis";
import type {
    NafathLoginRequest,
    NafathLoginResponse,
    NafathStatusRequest,
    NafathStatusResponse,
} from "../types";

export const nafathApi = {
    /**
     * Send Nafath login request with national ID
     */
    loginNafath: async (request: NafathLoginRequest): Promise<NafathLoginResponse> => {
        try {
            const { data } = await axiosDefaultRow.post(AUTH_API.nafathLogin, {
                id_number: request.nationalId,
                service: "DigitalServiceEnrollmentWithoutBio"
            });
            console.log(data, "newdasta")
            return {
                success: true,
                message: data.message || "تم إرسال طلب المصادقة بنجاح",
                data: {
                    random: data?.data?.random,
                    transId: data?.data?.transId,
                },
            };
        } catch (error: any) {
            return {
                success: false,
                message: error.message || "حدث خطأ في إرسال طلب المصادقة",
            };
        }
    },

    /**
     * Check Nafath verification status
     */
    checkNafathStatus: async (request: NafathStatusRequest): Promise<NafathStatusResponse> => {
        try {
            const { data } = await axiosDefaultRow.post("AUTH_API.nafathStatus", {
                nationalId: request.nationalId,
                transId: request.transId,
                random: request.random,
            });

            return {
                success: true,
                message: data.message || "تم التحقق من الحالة بنجاح",
                verified: data.verified || false,
            };
        } catch (error: any) {
            return {
                success: false,
                message: error.message || "حدث خطأ في التحقق من الحالة",
                verified: false,
            };
        }
    },
}; 