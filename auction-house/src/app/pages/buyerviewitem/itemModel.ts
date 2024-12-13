
export class ItemModel {
    itemName: string;
    description: string;
    initialPrice: number;
    highestBid: number;
    timeLeft: string;
    expirationDate: string;
    publishedDate: string;
    imageUrl: string;
    seller: string;
    bids: { buyer_id: number; date: string; amount: number }[]; // Inline type for bids
    availableFunds: number;
    is_buy_now: boolean;

    constructor(info: {
        success: boolean;
        available_funds: number;
        highest_bid: number;
        item_data: {
            id: number;
            name: string;
            image_url: string;
            description: string;
            initial_price: number;
            highest_bid: number;
            expiration_date: string;
            published_date: string;
            seller_id: number;
            is_buy_now: boolean;
        };
        bids_data: { buyer_id: number; date: string; amount: number }[];
        seller_name: string;
    }) {
        const item_data = info.item_data;
        const bids_data = info.bids_data;

        this.itemName = item_data.name;
        this.description = item_data.description;
        this.initialPrice = item_data.initial_price;
        this.highestBid = info.highest_bid;
        this.expirationDate = item_data.expiration_date;
        this.publishedDate = item_data.published_date;
        this.imageUrl = item_data.image_url;
        this.seller = info.seller_name;
        this.bids = bids_data;
        this.availableFunds = info.available_funds;
        this.is_buy_now = item_data.is_buy_now;
    }
}
