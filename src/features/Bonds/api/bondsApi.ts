import { BONDS_API } from "@utils/apis";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { errorHandler } from "@utils/axios/errorHandler";
import { store } from "@redux/store";
import type { IBondsMine, IBondsReceived } from "../types";


export const bondsApi = {
    getBonds: async (bondType: string): Promise<IBondsMine | IBondsReceived> => {
        try {
            const { data } = await axiosDefaultRow.get<any>(
                bondType === "mine" ? `${BONDS_API.myBonds}/${store.getState().Login.user_info.id}` : BONDS_API.receivedBonds
            );
            return data;
        } catch (error) {
            throw errorHandler(error);
        }
    },
}