export class ProfileModel {
    funds: number;
    email: string;
    name: string;
    itemId: number;
    activeBids: { item_id: number, name: string, description: string, your_bid: number, current_bid: number, image_url: string, is_buy_now: boolean, initial_price: number }[] = [];
    pastPurchases: { item_id: number, name: string, your_bid: number, image_url: string, is_buy_now: boolean, initial_price: number }[] = [];

    initialize(activeBidsWithItems: { item_id: number, name: string, description: string, max_bid: number, highest_bid: number, image_url: string, is_buy_now: boolean, initial_price: number }[], pastPurchases: { item_id: number, name: string, highest_bid: number, image_url: string, is_buy_now: boolean, initial_price: number }[]) {
        for (const bid of activeBidsWithItems) {
            const newBid = {
                item_id: bid.item_id,
                name: bid.name,
                description: bid.description,
                your_bid: bid.max_bid,
                current_bid: bid.highest_bid,
                image_url: bid.image_url,
                is_buy_now: bid.is_buy_now,
                initial_price: bid.initial_price
            }
            this.activeBids.push(newBid);
        }

        for (const purchase of pastPurchases) {
            const newPurchase = {
                item_id: purchase.item_id,
                name: purchase.name,
                your_bid: purchase.highest_bid,
                image_url: purchase.image_url,
                is_buy_now: purchase.is_buy_now,
                initial_price: purchase.initial_price
            }
            this.pastPurchases.push(newPurchase);
        }
    }

    constructor(info: { buyer_info: { funds: number, email: string, name: string }, active_bids_with_items: { item_id: number, name: string, description: string, max_bid: number, highest_bid: number, image_url: string, is_buy_now: boolean, initial_price: number }[], past_purchases: { item_id: number, name: string, highest_bid: number, image_url: string, is_buy_now: boolean, initial_price: number }[] }) {
        this.funds = info.buyer_info.funds;
        this.email = info.buyer_info.email;
        this.name = info.buyer_info.name;
        this.initialize(info.active_bids_with_items, info.past_purchases);
    }
}