'use client';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './editItem.css';
import { useRouter } from 'next/navigation';

const instance = axios.create({
    baseURL: 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse',
});

const editItem: React.FC = () => {
    const [name, setName] = useState<string>('');
    const [desc, setDesc] = useState<string>('');
    const [initialPrice, setInitialPrice] = useState<string>('');
    const [expiryDate, setExpiryDate] = useState<string>('');
    const [imageUrl, setImageUrl] = useState<string>('');
    const [itemBody, setItemBody] = useState<any>({});

    useEffect(() => {
        const storedItemBody = localStorage.getItem('item_body');
        if (storedItemBody) {
            const parsedItemBody = JSON.parse(storedItemBody);
            console.log("Parsed Item Body:", parsedItemBody);
            setItemBody(parsedItemBody);
            // Set initial values for controlled components
            setName(parsedItemBody[0].name || '');
            setDesc(parsedItemBody[0].description || '');
            setInitialPrice(parsedItemBody[0].initial_price || '');
            setExpiryDate(parsedItemBody[0].expiration_date || '');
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

    const handleImageDelete = async () => {
        const imageUrl = itemBody.image_url;
        console.log("Deleting image with URL:", imageUrl);
        console.log("Image Body:", itemBody);
        // if (imageUrl) {
        //     try {
        //         await instance.delete("deleteItemImage", { data: { imageUrl } });
        //         console.log("Image deleted successfully");
        //         setImageUrl('');
        //     } catch (error) {
        //         console.error("Error deleting image", error);
        //     }
        // } else {
        //     console.log("No image URL to delete");
        // }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InNhcGFuZGVAd3BpLmVkdSIsImlhdCI6MTczMDc0NDQ3MH0.3h_JtQYKi3KeZGCQCcX4UG1r9U97BMMghSPJj5ENB1Y";
        const response = await instance.put("seller/editItem", {
            "item_id": localStorage.getItem('item_id'),
            "item_name": name,
            "description": desc,
            "initial_price": initialPrice,
            "image_url": imageUrl,
            "expiration_date": expiryDate,
        }, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        alert("Item Edited successfully!");
        setName('');
        setDesc('');
        setInitialPrice('');
        setExpiryDate('');
        setImageUrl('');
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
        <div>
            <button className="back-button" onClick={() => window.location.href = "/pages/sellerPage"}>
                &larr; Back
            </button>
            <div className="form-container">
                <h1>Edit Item</h1>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="name"><strong>Item Name</strong></label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder='Enter item name'
                        required
                    />

                    <label htmlFor="desc"><strong>Description</strong></label>
                    <textarea
                        id="desc"
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                        placeholder="Enter item description"
                        required
                    ></textarea>

                    <label htmlFor="initialPrice"><strong>Initial Price</strong></label>
                    <input
                        type="text"
                        id="initialPrice"
                        value={initialPrice}
                        onChange={(e) => setInitialPrice(e.target.value)}
                        placeholder="Initial Price"
                        required
                    />

                    <label htmlFor="image"><strong>Upload Image</strong></label>
                    <input
                        type="file"
                        id="image"
                        accept="image/*"
                        onChange={handleImageUpload}
                        required
                    />

                    <label htmlFor="expiryDate"><strong>Expiry Date</strong></label>
                    <input
                        type="datetime-local"
                        id="expiryDate"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(e.target.value)}
                        min={getMinExpiryDate()}
                        required
                    />

                    <button type="submit">Edit Item</button>
                </form>
            </div>
        </div>

    );
};

export default editItem;
