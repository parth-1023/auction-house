export class ItemModel {
    itemName: string;
    description: string;
    initialPrice: number;
    timeLeft: string;
    expirationDate: string;
    publishedDate: string;
    imageUrl: string;
    seller: string;
    is_buy_now: boolean;

    constructor(info: {
        success: boolean;
        item_data: {
            id: number;
            name: string;
            image_url: string;
            description: string;
            initial_price: number;
            expiration_date: string;
            published_date: string;
            seller_id: number;
            is_buy_now: boolean;
        };
        seller_name: string;
    }) {
        const item_data = info.item_data;
        this.itemName = item_data.name;
        this.description = item_data.description;
        this.initialPrice = item_data.initial_price;
        this.expirationDate = item_data.expiration_date;
        this.publishedDate = item_data.published_date;
        this.imageUrl = item_data.image_url;
        this.seller = info.seller_name;
        this.is_buy_now = item_data.is_buy_now;
    }
}
