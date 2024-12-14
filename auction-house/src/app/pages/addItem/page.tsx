'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

const instance = axios.create({
    baseURL: 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse',
});

const AddItem: React.FC = () => {
    const router = useRouter();
    const [name, setName] = useState<string>('');
    const [desc, setDesc] = useState<string>('');
    const [initialPrice, setInitialPrice] = useState<string>('');
    const [expiryDate, setExpiryDate] = useState<string>('');
    const [imageUrl, setImageUrl] = useState<string>('');

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = async () => {
                const base64String = reader.result?.toString().split(',')[1];
                if (base64String) {
                    try {
                        const res = await instance.post("uploadItemImage", { imageBase64: base64String });
                        console.log("Image uploaded successfully", res.data);
                        setImageUrl(res.data.imageUrl);
                    } catch (error) {
                        console.error("Error uploading image", error);
                    }
                }
            };
            reader.readAsDataURL(file);
        } else {
            console.log("No file selected");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const isBuyNow = (document.getElementById('buyNowYes') as HTMLInputElement).checked;

        let payload: {
            item_name: string;
            description: string;
            initial_price: string;
            image_url: string;
            buy_now: number;
            expiration_date?: string | undefined;
        };

        if (isBuyNow) {
            payload = {
                "item_name": name,
                "description": desc,
                "initial_price": initialPrice,
                "image_url": imageUrl,
                "buy_now": 1,
                "expiration_date": null,
            }
        }
        else {
            payload = {
                "item_name": name,
                "description": desc,
                "initial_price": initialPrice,
                "image_url": imageUrl,
                "buy_now": 0,
                "expiration_date": expiryDate,
            }
        }

        const token = localStorage.getItem('token');
        try {
            await instance.post("seller/addItem", payload, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });
            alert("Item added successfully!");
            setName('');
            setDesc('');
            setInitialPrice('');
            setExpiryDate('');
            setImageUrl('');
            router.push('/pages/sellerPage');
        } catch (error) {
            console.log(error)
            alert(`Error adding item: ${error.response.data.msg}`);
        }
    };

    const getMinExpiryDate = () => {
        const today = new Date();
        today.setDate(today.getDate() + 1); // Add one day
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const hours = String(today.getHours()).padStart(2, '0');
        const minutes = String(today.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <button
                className="absolute top-5 left-5 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 shadow-lg"
                onClick={() => router.push("/pages/sellerPage")}
            >
                &larr; Back
            </button>
            <div className="bg-white w-11/12 md:w-1/2 lg:w-1/3 rounded-lg shadow-lg p-6">
                <h1 className="text-2xl font-bold text-gray-700 text-center mb-6">Add Item</h1>
                <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
                    <label htmlFor="name" className="text-gray-600 font-medium mb-1">Item Name</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Name"
                        required
                        className="p-3 mb-4 border rounded-md focus:ring-2 focus:ring-blue-500"
                    />

                    <label htmlFor="desc" className="block text-gray-600 font-medium mb-2">Description</label>
                    <textarea
                        id="desc"
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                        placeholder="Description"
                        className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
                        required
                    ></textarea>

                    <label className="block text-gray-600 font-medium mb-2">Buy Now Option</label>
                    <div className="flex items-center mb-4">
                        <input
                            type="radio"
                            id="buyNowYes"
                            name="buyNow"
                            value="yes"
                            className="mr-2"
                            onChange={() => {
                                setInitialPrice('0');
                                document.getElementById('initialPriceLabel')!.innerText = 'Price';
                                document.getElementById('expiryDateContainer')!.style.display = 'none';
                                (document.getElementById('expiryDate') as HTMLInputElement).required = false;
                            }}
                        />
                        <label htmlFor="buyNowYes" className="mr-4">Yes</label>
                        <input
                            type="radio"
                            id="buyNowNo"
                            name="buyNow"
                            value="no"
                            className="mr-2"
                            onChange={() => {
                                setInitialPrice('');
                                document.getElementById('initialPriceLabel')!.innerText = 'Initial Price';
                                document.getElementById('expiryDateContainer')!.style.display = 'block';
                                (document.getElementById('expiryDate') as HTMLInputElement).required = true;
                            }}
                        />
                        <label htmlFor="buyNowNo">No</label>
                    </div>

                    <label id="initialPriceLabel" htmlFor="initialPrice" className="block text-gray-600 font-medium mb-2">Initial Price</label>
                    <input
                        type="text"
                        id="initialPrice"
                        value={initialPrice}
                        onChange={(e) => setInitialPrice(e.target.value)}
                        placeholder="Initial Price"
                        className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
                        required
                    />

                    <label htmlFor="image" className="block text-gray-600 font-medium mb-2">Upload Image</label>
                    <input
                        type="file"
                        id="image"
                        accept="image/*"
                        onChange={handleImageUpload}
                        required
                        className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
                    />

                    <div id="expiryDateContainer">
                        <label htmlFor="expiryDate" className="block text-gray-600 font-medium mb-2">Expiry Date</label>
                        <input
                            type="datetime-local"
                            id="expiryDate"
                            value={expiryDate}
                            onChange={(e) => setExpiryDate(e.target.value)}
                            min={getMinExpiryDate()}
                            required
                            className="p-3 mb-4 border rounded-md focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-md font-medium hover:bg-blue-700 shadow-md"
                    >
                        Add Item
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddItem;
