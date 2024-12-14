'use client';
import React, { Suspense, useEffect, useState } from 'react';
import axios from 'axios';
import { useSearchParams } from 'next/navigation';
import { ItemModel } from './itemModel';

import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';


const instance = axios.create({
    baseURL: 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse',
});

const fetchItemData = async (itemId: string | null) => {
    try {
        const itemData = await instance.get(`/customer/viewItem?item_id=${itemId}`, {

        });
        return itemData.data;
    } catch (error) {
        console.log(error);
        return null;
    }
}

function ViewItemCustomer() {
    const [itemModel, setItemModel] = useState<ItemModel | null>(null);
    const [loading, setLoading] = useState(true);
    const [timeLeft, setTimeLeft] = useState<string>('');
    const searchParams = useSearchParams();
    const itemId = searchParams.get('item_id');


    useEffect(() => {
        fetchItemData(itemId).then((data) => {
            if (data) {
                const newItemModel = new ItemModel(data);
                setItemModel(newItemModel);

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
                        <h2 className="text-lg font-medium text-gray-900 mb-3">Description:</h2>
                        <p className="text-gray-600">{itemModel?.description}</p>
                    </div>
                    <div>
                        <div className="text-sm text-gray-500">{itemModel.is_buy_now ? `` : `Time Left`}</div>
                        <div className="text-xl font-semibold text-gray-900">{itemModel.is_buy_now ? `` : `${timeLeft}`}</div>
                    </div>
                    {itemModel.is_buy_now && (
                        <div className="mt-4 flex justify-center">
                            <button className="w-1/2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300"
                                onClick={() => {
                                    window.location.href = `/pages/signIn`;
                                }}>
                                Sign in to Buy Now
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

function ViewItem() {
    return (
        <Suspense>
            <ViewItemCustomer></ViewItemCustomer>
        </Suspense>
    )
}

export default ViewItem