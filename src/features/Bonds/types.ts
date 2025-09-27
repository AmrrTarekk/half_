export interface IBondsMine {
    data: {
        bond_id: number;
        image_url: string;
        uploaded_at: string;
        advertisement: {
            id: number;
            advertisement_number: string;
            type: string;
            price: number;
            location: string;
            description: string;
            status: string;
            is_favorite: boolean;
            created_at: string;
        };
        advertisement_owner: {
            id: number;
            name: string;
            phone: string;
            email: string;
            account_type: string;
            val_certification: string;
            created_at: string;
        };
    }[]
}

export interface IBondsReceived {
    data: {
        bond_id: number;
        image_url: string;
        uploaded_at: string;
        user: {
            id: number;
            name: string;
            email: string;
            phone: string;
            account_type: string;
            val_certification: string;
            other_certifications: string;
            commercial_register: string;
            created_at: string;
            updated_at: string;
        };
        advertisement: {
            id: number;
            advertisement_number: string;
            type: string;
            price: number;
            location: string;
            real_estate_property: string;
            total_area: string;
            description: string;
            status: string;
            created_at: string;
            user_id: number;
            is_favorite: boolean;
        };
    }[]
}