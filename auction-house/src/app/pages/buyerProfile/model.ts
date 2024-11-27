export class ProfileModel {
    funds: number;
    email: string;
    name: string;
    itemId: number;
    activeBids: { [key: string]: any }[] = [];
    pastPurchases: { [key: string]: any }[] = [];

    initialize(activeBidsWithItems: { [key: string]: any }[], pastPurchases: { [key: string]: any }[]) {
        for (const bid of activeBidsWithItems) {
            const newBid = {
                item_id: bid.item_id,
                name: bid.name,
                description: bid.description,
                your_bid: bid.max_bid,
                current_bid: bid.highest_bid,
                image_url: bid.image_url,
            }
            this.activeBids.push(newBid);
        }

        for (const purchase of pastPurchases) {
            const newPurchase = {
                item_id: purchase.item_id,
                name: purchase.name,
                your_bid: purchase.highest_bid,
                image_url: purchase.image_url,
            }
            this.pastPurchases.push(newPurchase);
        }
    }

    constructor(info: any) {
        this.funds = info.buyer_info.funds;
        this.email = info.buyer_info.email;
        this.name = info.buyer_info.name;
        this.initialize(info.active_bids_with_items, info.past_purchases);
    }
}