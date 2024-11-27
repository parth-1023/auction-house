  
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
    bids: any[]; // Updated type for bids
    availableFunds: number;

    constructor(info: any) {
            this.itemName = info.item_data.name;
            this.description = info.item_data.description;
            this.initialPrice = info.item_data.initial_price;
            this.highestBid = info.highest_bid;
            this.expirationDate = info.item_data.expiration_date;
            this.publishedDate = info.item_data.published_date;
            this.imageUrl = info.item_data.image_url;
            // Todo: Seller is not sent in the response
            this.seller = info.seller_name;
            this.bids = info.bids_data;
            this.availableFunds = info.available_funds;
        }
}
