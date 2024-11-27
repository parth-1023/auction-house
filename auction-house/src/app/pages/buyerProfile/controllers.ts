import { ProfileModel } from "./model";
import axios from "axios";

const instance = axios.create({
    baseURL: 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse',
});

export function handleAddFunds(amount: number, profileModel: ProfileModel) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

    try {
        const response = instance.post("/buyer/addFunds", {
            amount: amount,
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        console.log(response);
        profileModel.funds += amount;
    }
    catch (error) {
        console.log(error);
    }

    return;
}

export function handleViewItem(itemId: number) {
    window.location.href = `/pages/buyerviewitem?item_id=${itemId}`;
}

export async function handleCloseAccount(): Promise<boolean | null> {
    alert("Are you sure you want to close your account?");
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';

    try {
        await instance.post("/buyer/closeAccount", {}, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        localStorage.removeItem('token');
    }
    catch (error) {
        console.log(error);
        return null;
    }

    return true;
}