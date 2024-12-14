import React from "react";
import { handleViewItem } from "../../app/pages/buyerProfile/controllers";

interface CardProps {
    name: string;
    yourBid: number;
    currentBid: number;
    imageUrl: string;
    itemId: number;
    is_buy_now: boolean;
    initial_price: number;
}

const Card: React.FC<CardProps> = ({ name, yourBid, currentBid, imageUrl, itemId, is_buy_now, initial_price }) => {
    // Check if the current bid matches the user's bid
    const isHighlighted = currentBid === yourBid;

    // Tailwind classes for highlighting the card when bids match
    const highlightClasses = isHighlighted
        ? "border-4 border-green-500"
        : "";

    return (
        <div
            className={`max-w-xs bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 overflow-hidden ${highlightClasses}`}
            style={{ marginLeft: 120, marginRight: 120, marginTop: 0 }}
        >
            <img
                src={imageUrl}
                alt={name}
                className="w-full h-48 object-cover"
            />
            <div className="p-5">
                <a href="#">
                    <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{name}</h5>
                </a>


                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">{is_buy_now ? `Price: ${initial_price}` : `Your Bid: ${yourBid}$`}</p>
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">{is_buy_now ? `` : `Current Bid: ${currentBid}$`}</p>


                <a
                    href="#"
                    className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    onClick={() => handleViewItem(itemId)}
                >
                    View Item
                    <svg
                        className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 14 10"
                    >
                        <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M1 5h12m0 0L9 1m4 4L9 9"
                        />
                    </svg>
                </a>
            </div>
        </div>
    );
};

export default Card;
