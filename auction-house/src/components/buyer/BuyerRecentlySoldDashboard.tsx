'use client';
import React, { useState, useEffect } from "react";
import 'tailwindcss/tailwind.css';
import { useRouter } from 'next/navigation';
import apiService from '../../services/apiService';
import Header from './Header';
import SortDropdown from './SortDropdown';
import ItemList from './ItemList';


const RecentlySoldHomePage = () => {
    const [items, setItems] = useState<any[]>([]);
    const [filteredItems, setFilteredItems] = useState<any[]>([]);
    const [timeLeft, setTimeLeft] = useState<Record<string, string>>({});
    const [searchTerm, setSearchTerm] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const router = useRouter();



    // Fetch recently sold items
    const fetchItems = async () => {
        try {
            const data = await apiService.get('/buyer/activeItems'); // Adjust the API endpoint
            setItems(data.recently_sold_items);
            setFilteredItems(data.recently_sold_items);
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };


    // Filter items based on search term
    useEffect(() => {
        if (searchTerm === "") {
            setFilteredItems(items);
        } else {
            const filtered = items.filter(item =>
                item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.description?.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredItems(filtered);
        }
    }, [searchTerm, items]);

    // Calculate time left for each item
    const calculateTimeLeft = (expirationDate: string): string => {
        const expiredDate = new Date(expirationDate).toLocaleString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        });
        return `${expiredDate}`;
    };

    useEffect(() => {
        const updateTimeLeft = () => {
            const updatedTimeLeft: Record<string, string> = {};
            filteredItems.forEach(item => {
                updatedTimeLeft[item.item_id] = calculateTimeLeft(item.expiration_date);
            });
            setTimeLeft(updatedTimeLeft);
        };
        const interval = setInterval(updateTimeLeft, 1000);
        updateTimeLeft(); // Initial calculation
        return () => clearInterval(interval); // Cleanup interval
    }, [filteredItems]);

    // Sort items based on the selected criteria
    const sortItems = (key: string) => {
        const sortedItems = [...filteredItems].sort((a, b) => {
            if (key === "price") return b.max_price - a.max_price;
            if (key === "published_date") return new Date(a.published_date).getTime() - new Date(b.published_date).getTime();
            if (key === "expiration_date") return new Date(a.expiration_date).getTime() - new Date(b.expiration_date).getTime();
            return 0;
        });
        setFilteredItems(sortedItems);
    };

    // Handle item click
    const handleItemClick = (item_id: string) => {
        router.push(`/pages/buyerviewitem?item_id=${item_id}`);
    };

    // Check for token on component load
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setIsLoggedIn(true);
            fetchItems(); // Proceed to fetch items if logged in
        } else {
            setIsLoggedIn(false);
            router.push('/'); // Redirect to sign-in/sign-up page
        }
    }, []);

    if (!isLoggedIn) return null; // Don't render anything until login status is checked


    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header */}
            <Header
                title="Abey!"
                searchPlaceholder="Search recently sold items..."
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                links={[{ href: '/pages/buyer', label: 'View Active Items' }]}
                onNotificationClick={() => console.log('Notification Clicked')}
                onSettingsClick={() => console.log('Settings Clicked')}
            />

            {/* Hero Section */}

            {/* Sort Dropdown */}
            <div className="p-4 bg-gray-100 flex justify-between items-center">
                <SortDropdown
                    options={[
                        { label: 'Published Date', value: 'published_date' },
                        { label: 'Expiration Date', value: 'expiration_date' },
                        { label: 'Highest Bid', value: 'price' },
                    ]}
                    onSort={sortItems}
                />
                <div className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded shadow-md">
                    <p className="text-gray-700 font-semibold">Recently Sold Items:</p>
                    <p className="text-black-500">{filteredItems.length} / {items.length}</p>
                </div>
            </div>

            {/* Item List */}
            <ItemList
                items={filteredItems}
                isLoading={isLoading}
                timeLeft={timeLeft}
                onItemClick={handleItemClick}
            />
        </div>
    );
};

export default RecentlySoldHomePage;
