export interface NafathLoginRequest {
    nationalId: string;
}

export interface NafathLoginResponse {
    success: boolean;
    message: string;
    data?: {
        random: string;
        transId: string;
    };
}

export interface NafathStatusRequest {
    nationalId: string;
    transId: string;
    random: string;
}

export interface NafathStatusResponse {
    success: boolean;
    message: string;
    verified: boolean;
}
