'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

const instance = axios.create({
    baseURL: 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse',
});

const EditItem: React.FC = () => {
    const router = useRouter();
    const [name, setName] = useState<string>('');
    const [desc, setDesc] = useState<string>('');
    const [initialPrice, setInitialPrice] = useState<string>('');
    const [expiryDate, setExpiryDate] = useState<string>('');
    const [imageUrl, setImageUrl] = useState<string>('');
    const [isBuyNow, setIsBuyNow] = useState<boolean>(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    interface ItemBody {
        id: string;
        name: string;
        description: string;
        initial_price: string;
        expiration_date: string;
        image_url?: string;
        is_buy_now?: boolean;
    }

    const [itemBody, setItemBody] = useState<ItemBody>({
        id: '',
        name: '',
        description: '',
        initial_price: '',
        expiration_date: '',
        is_buy_now: false,
    });

    useEffect(() => {
        const storedItemBody = localStorage.getItem('item_body');
        if (storedItemBody) {
            const parsedItemBody = JSON.parse(storedItemBody);
            setItemBody(parsedItemBody);
            setName(parsedItemBody.name || '');
            setDesc(parsedItemBody.description || '');
            setInitialPrice(parsedItemBody.initial_price || '');
            setExpiryDate(parsedItemBody.expiration_date || '');
            setIsBuyNow(parsedItemBody.is_buy_now || false);
        }
    }, []);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        handleImageDelete();
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = async () => {
                const base64String = reader.result?.toString().split(',')[1];
                if (base64String) {
                    try {
                        const res = await instance.post('uploadItemImage', { imageBase64: base64String });
                        setImageUrl(res.data.imageUrl);
                    } catch (error) {
                        console.error('Error uploading image', error);
                    }
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleImageDelete = async () => {
        console.log('Deleting image with URL:', itemBody.image_url);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        try {
            await instance.put(
                'seller/editItem',
                {
                    item_id: itemBody.id,
                    item_name: name,
                    description: desc,
                    initial_price: initialPrice,
                    image_url: imageUrl,
                    expiration_date: expiryDate,
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    }
                }
            );
            setSuccessMessage('Item Edited successfully!');
            router.push('/pages/sellerPage');
        } catch (error) {
            console.log('Error editing item:', error);
            setError(`${error.response.data.msg}`);
        }
    };

    const getMinExpiryDate = () => {
        const today = new Date();
        today.setDate(today.getDate() + 1);
        return today.toISOString().slice(0, 16);
    };
    const handleCloseSnackbar = () => {
        setError('');
        setSuccessMessage('');
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <button
                className="absolute top-5 left-5 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 shadow-md"
                onClick={() => router.push('/pages/sellerPage')}
            >
                &larr; Back
            </button>
            <div className="bg-white w-11/12 md:w-1/2 lg:w-1/3 rounded-lg shadow-lg p-6">
                <h1 className="text-2xl font-bold text-gray-700 text-center mb-6">Edit Item</h1>
                <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-gray-600 font-medium mb-2">
                            Item Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter item name"
                            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label htmlFor="desc" className="block text-gray-600 font-medium mb-2">
                            Description
                        </label>
                        <textarea
                            id="desc"
                            value={desc}
                            onChange={(e) => setDesc(e.target.value)}
                            placeholder="Enter item description"
                            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
                        ></textarea>
                    </div>

                    <div>
                        <label htmlFor="initialPrice" className="block text-gray-600 font-medium mb-2">
                            Initial Price
                        </label>
                        <input
                            type="text"
                            id="initialPrice"
                            value={initialPrice}
                            onChange={(e) => setInitialPrice(e.target.value)}
                            placeholder="Initial Price"
                            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label htmlFor="image" className="block text-gray-600 font-medium mb-2">
                            Upload Image
                        </label>
                        <input
                            type="file"
                            id="image"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {!isBuyNow && (
                        <div>
                            <label htmlFor="expiryDate" className="block text-gray-600 font-medium mb-2">
                                Expiry Date
                            </label>
                            <input
                                type="datetime-local"
                                id="expiryDate"
                                value={expiryDate.slice(0, 16)}
                                onChange={(e) => setExpiryDate(e.target.value)}
                                min={getMinExpiryDate()}
                                className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-md font-medium hover:bg-blue-700 shadow-md"
                    >
                        Edit Item
                    </button>
                </form>
            </div>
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
    );
};

export default EditItem;
