'use client';
import React, { useState } from "react";
import ItemTabs from "./ItemTabs";
import ActiveBids from "./ActiveBids";
import PastPurchases from "./PastPurchases";

interface ActiveBidItem {
    item_id: number;
    name: string;
    description: string;
    your_bid: number;
    current_bid: number;
    image_url: string;
    is_buy_now: boolean;
    initial_price: number;
}

interface PastPurchaseItem {
    item_id: number;
    name: string;
    your_bid: number;
    image_url: string;
    is_buy_now: boolean;
    initial_price: number;
}

interface BuyerDashboardProps {
    activeBids: ActiveBidItem[];
    pastPurchases: PastPurchaseItem[];
}

const BuyerDashboard: React.FC<BuyerDashboardProps> = ({ activeBids, pastPurchases }) => {
    const [currentTab, setCurrentTab] = useState("Active Bids");

    const renderTabContent = () => {
        switch (currentTab) {
            case "Active Bids":
                return <ActiveBids bids={activeBids} />;
            case "Past Purchases":
                return <PastPurchases purchases={pastPurchases} />;
            default:
                return null;
        }
    };

    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            <div className="flex justify-center space-x-4 pb-2 mb-8">
                <ItemTabs
                    categories={[
                        "Active Bids",
                        "Past Purchases",
                    ]}
                    onSelectCategory={setCurrentTab}
                />
            </div>
            {renderTabContent()}
        </div>
    );
};

export default BuyerDashboard;