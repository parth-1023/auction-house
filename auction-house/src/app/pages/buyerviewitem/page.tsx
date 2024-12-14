'use client';
import React, { Suspense, useEffect, useState } from 'react';
import axios from 'axios';
import { useSearchParams } from 'next/navigation';
import { ItemModel } from './itemModel';

import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

const instance = axios.create({
    baseURL: 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse',
});

const fetchItemData = async (itemId: string | null) => {
    try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';
        const itemData = await instance.get(`/buyer/viewItem?item_id=${itemId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return itemData.data;
    } catch (error) {
        console.log(error);
        return null;
    }
}

function ViewItemFun() {
    const [itemModel, setItemModel] = useState<ItemModel | null>(null);
    const [loading, setLoading] = useState(true);
    const [bidAmount, setBidAmount] = useState<number>(0);
    const [timeLeft, setTimeLeft] = useState<string>('');
    const searchParams = useSearchParams();
    const itemId = searchParams.get('item_id');

    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const handleCloseSnackbar = () => {
        setError('');
        setSuccessMessage('');
    };

    useEffect(() => {
        fetchItemData(itemId).then((data) => {
            if (data) {
                const newItemModel = new ItemModel(data);
                setItemModel(newItemModel);

                const initialBidAmount =
                    newItemModel.highestBid === 0
                        ? newItemModel.initialPrice + 1
                        : newItemModel.highestBid + 1;
                setBidAmount(initialBidAmount);

                const calculateTimeLeft = (expirationDate: string) => {
                    const now = new Date().getTime();
                    const expiry = new Date(expirationDate).getTime();
                    const diff = expiry - now;

                    if (diff <= 0) return 'Expired';

                    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                    return `${days}d ${hours}h ${minutes}m`;
                };
                // Initialize time left
                setTimeLeft(calculateTimeLeft(newItemModel.expirationDate));

                // Update time left every minute
                const interval = setInterval(() => {
                    setTimeLeft(calculateTimeLeft(newItemModel.expirationDate));
                }, 60000); // Update every minute
                setLoading(false);
                return () => clearInterval(interval); // Cleanup interval on unmount
            }
        }).catch((error) => {
            console.log("error while fetching data", error);
            setLoading(false);
        });
    }, [itemId]);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    let minBidAmount = 0;
    if (itemModel?.highestBid === 0) {
        minBidAmount = itemModel ? itemModel.initialPrice + 1 : 0;
    } else {
        minBidAmount = itemModel ? itemModel.highestBid + 1 : 0;
    }

    const handleIncrement = () => {
        if (itemModel) {
            // Increment by 1, but ensure it doesn't exceed max available funds
            const newBidAmount = bidAmount + 1;
            setBidAmount(newBidAmount);
        }
    };

    const handleDecrement = () => {
        if (itemModel && bidAmount > minBidAmount) {
            // Decrement by 1, but ensure it doesn't go below minimum bid
            const newBidAmount = Math.max(bidAmount - 1, minBidAmount);
            setBidAmount(newBidAmount);
        }
    };

    const handleBidAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!itemModel) return;

        const inputValue = Number(e.target.value);

        const newBidAmount = !isNaN(inputValue)
            ? Math.max(inputValue, minBidAmount)
            : minBidAmount;

        setBidAmount(newBidAmount);
    };

    const handleBuyNow = async () => {
        try {
            const token = localStorage.getItem('token')

            const res = await instance.post('/buyer/buyNow', {
                "item_id": itemId
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            if (res.status === 200) {
                setSuccessMessage('Successfully Purchased');
            }
            setInterval(() => {
                window.location.href = '/pages/buyer';
            }, 3000); // Update every 3 seconds
        }
        catch (error) {

            if (error.status === 400) {
                setError(error.response.data.msg);
            }
        }
    }

    const handlePlaceBid = async () => {
        try {
            const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';
            // const response = await instance.post(`/buyer/placeBid?item_id=${itemId}&amt=${bidAmount}`
            const response = await instance.post("/buyer/placeBid", {
                "item_id": itemId,
                "amount": bidAmount
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });


            console.log(response);
            setSuccessMessage("Successfully placed bid");

            const updatedData = await fetchItemData(itemId);
            if (updatedData) {
                const updatedItemModel = new ItemModel(updatedData);
                setItemModel(updatedItemModel);

                const initialBidAmount =
                    updatedItemModel.highestBid === 0
                        ? updatedItemModel.initialPrice + 1
                        : updatedItemModel.highestBid + 1;
                setBidAmount(initialBidAmount);

                const calculateTimeLeft = (expirationDate: string) => {
                    const now = new Date().getTime();
                    const expiry = new Date(expirationDate).getTime();
                    const diff = expiry - now;

                    if (diff <= 0) return 'Expired';

                    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                    return `${days}d ${hours}h ${minutes}m`;
                };

                setTimeLeft(
                    updatedItemModel.expirationDate
                        ? calculateTimeLeft(updatedItemModel.expirationDate)
                        : 'Expired'
                );
            }
        } catch (error) {
            setError(error.response.data.msg)
        }
    };

    return (
        <div className="min-h-screen bg-gray-100/50">
            {/* Navigation */}
            {/* <div className="p-3">
                <h1>Item ID: {itemId}</h1>
            </div> */}
            <div>
                <br></br>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column - Image */}
                <div className="rounded-xl shadow-sm p-8" style={{ backgroundColor: '#E3E5FA' }}>
                    <div className="aspect-square bg-gray-50 rounded-lg flex items-center justify-center">
                        <img
                            src={itemModel?.imageUrl || "/api/placeholder/600/600"}
                            alt={itemModel?.itemName}
                            className="max-w-full max-h-full object-contain"
                        />
                    </div>
                </div>

                {/* Right Column - Details */}
                <div className="bg-white rounded-xl shadow-sm p-8">
                    {/* Header Section */}
                    <div className="space-y-4 border-b border-gray-100 pb-6">
                        <div className="text-right text-sm text-gray-500">
                            Available Funds: ${itemModel?.availableFunds}
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            {itemModel?.itemName}
                        </h1>
                        <div>
                            <div className="text-sm text-gray-500">Sold By</div>
                            <div className="text-lg font-medium text-gray-900">{itemModel?.seller}</div>
                        </div>
                    </div>

                    {/* Published Date */}
                    <div className="py-4 border-b border-gray-100">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-500">Published Date</span>
                            <span className="text-gray-900">
                                {itemModel?.publishedDate
                                    ? new Date(itemModel.publishedDate).toLocaleDateString('en-US')
                                    : 'N/A'}
                            </span>
                        </div>
                    </div>
                    {/* Description */}
                    <div className="py-4 border-b border-gray-100">
                        <h2 className="text-lg font-medium text-gray-900 mb-3">{itemModel.is_buy_now ? `` : `Description:`}</h2>
                        <p className="text-gray-600">{itemModel.is_buy_now ? `` : `Description:${itemModel?.description}`}</p>
                    </div>

                    {/* Bid History */}
                    <div className="py-4 border-b border-gray-100">
                        <div className="overflow-y-auto max-h-32 rounded">
                            {!itemModel.is_buy_now && (
                                <table className="w-auto mx-auto text-sm rounded-lg table-auto">
                                    <thead className="bg-gray-200 sticky top-0">
                                        <tr className="text-left text-gray-700">
                                            <th className="pb-2 px-2">User</th>
                                            <th className="pb-2 px-2 text-center">Date</th>
                                            <th className="pb-2 px-2 text-right">Value</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {itemModel?.bids.map((bid, index) => (
                                            <tr key={index} className="border-t border-gray-300">
                                                <td className="py-2 px-2 text-gray-900">{bid.buyer_id}</td>
                                                <td className="py-2 px-2 text-gray-500">{bid.date}</td>
                                                <td className="py-2 px-2 text-gray-900 text-right">{bid.amount}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}

                        </div>
                    </div>

                    {/* Bidding Section */}
                    <div className="pt-6 space-y-6">
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <div className="text-sm text-gray-500">Initial Price ($)</div>
                                <div className="text-xl font-semibold text-gray-900">{itemModel?.initialPrice}</div>
                            </div>
                            <div>
                                <div className="text-sm text-gray-500">{itemModel.is_buy_now ? `` : `$Highest Bid ($)`}</div>
                                <div className="text-xl font-semibold text-gray-900">{itemModel.is_buy_now ? `` : `${itemModel?.highestBid}`}</div>
                            </div>
                            <div>
                                <div className="text-sm text-gray-500">{itemModel.is_buy_now ? `` : `Time Left`}</div>
                                <div className="text-xl font-semibold text-gray-900">{itemModel.is_buy_now ? `` : `${timeLeft}`}</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="text-sm text-gray-500 w-24">{itemModel.is_buy_now ? `` : `$Amount ($)`}</div>
                            <div className="flex items-center gap-2 flex-1">
                                {!itemModel?.is_buy_now && (
                                    <>
                                        <button
                                            onClick={handleDecrement}
                                            className="w-10 h-10 rounded-lg transition-colors bg-[#E3E5FA] hover:bg-gray-100 flex items-center justify-center text-gray-600">
                                            -
                                        </button>
                                        <input
                                            type="number"
                                            value={bidAmount}
                                            onChange={handleBidAmountChange}
                                            className="flex-1 h-10 border border-gray-200 rounded-lg text-center"
                                        />
                                        <button
                                            onClick={handleIncrement}
                                            className="w-10 h-10 rounded-lg transition-colors bg-[#E3E5FA] hover:bg-gray-100 flex items-center justify-center text-gray-600">
                                            +
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="flex justify-center">
                            <button
                                onClick={itemModel.is_buy_now ? handleBuyNow : handlePlaceBid}
                                className="text-black py-2 px-6 rounded-lg font-medium transition-colors bg-[#828df9] hover:bg-[#E3E5FA]">
                                {itemModel.is_buy_now ? `Buy Now` : `Place Bid`}
                            </button>
                            {/* Success Snackbar */}
                            <Snackbar open={!!successMessage} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
                                <MuiAlert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
                                    {successMessage}
                                </MuiAlert>
                            </Snackbar>

                            {/* Error Snackbar */}
                            <Snackbar open={!!error} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
                                <MuiAlert onClose={handleCloseSnackbar} severity="error" sx={{ width: '100%' }}>
                                    {error}
                                </MuiAlert>
                            </Snackbar>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

function ViewItem() {
    return (
        <Suspense>
            <ViewItemFun></ViewItemFun>
        </Suspense>
    )
}

export default ViewItem