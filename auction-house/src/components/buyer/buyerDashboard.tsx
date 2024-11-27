'use client';
import React, { useState, useEffect } from "react";
import 'tailwindcss/tailwind.css';
import { useRouter } from 'next/navigation';
import apiService from '../../services/apiService';
import Header from './Header';
import SortDropdown from './SortDropdown';
import HeroSection from './HeroSection';
import ItemList from './ItemList';

const HomePage = () => {
    const [items, setItems] = useState([]);
    const [filteredItems, setFilteredItems] = useState([]);
    const [timeLeft, setTimeLeft] = useState<Record<string, string>>({});
    const [searchTerm, setSearchTerm] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false); // To check if user is logged in
    const router = useRouter();

    const products = [
        {
            image: 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-16.png',
            name: 'Apple Iphone 16',
        },
        {
            image: 'https://storage.googleapis.com/gweb-uniblog-publish-prod/images/P9P9PThumbnail_16x9_Opt2_2.width-1300.jpg',
            name: 'Pixel 9 Pro',
        },
        {
            image: 'https://pelorus-statamic.s3.eu-west-2.amazonaws.com/images/magna-grecia-yacht-exterior-itinerary-hero.jpg',
            name: 'Yacht',
        },
    ];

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

    // Fetch active items
    const fetchItems = async () => {
        try {
            const data = await apiService.get('/buyer/activeItems');
            setItems(data.active_items);
            setFilteredItems(data.active_items);
            console.log("XDDDDDDDDDDDDDDD");
            console.log(data.active_items);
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
        const now = new Date().getTime();
        const expiry = new Date(expirationDate).getTime();
        const difference = expiry - now;

        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((difference / (1000 * 60)) % 60);
            const seconds = Math.floor((difference / 1000) % 60);
            return `${days}d ${hours}h ${minutes}m ${seconds}s`;
        }
        return "Expired";
    };

    // Update time left for each filtered item every second
    useEffect(() => {
        const updateTimeLeft = () => {
            const updatedTimeLeft: Record<string, string> = {};
            filteredItems.forEach(item => {
                if (item.expiration_date) {
                    updatedTimeLeft[item.item_id] = calculateTimeLeft(item.expiration_date);
                }
            });
            setTimeLeft(updatedTimeLeft);
        };

        const interval = setInterval(updateTimeLeft, 1000);
        updateTimeLeft(); // Initial calculation

        return () => clearInterval(interval); // Cleanup interval on unmount
    }, [filteredItems]); // Trigger when filteredItems changes

    // Sort items
    const sortItems = (key: string) => {
        const sortedItems = [...filteredItems].sort((a, b) => {
            if (key === 'price') return b.max_price - a.max_price;
            if (key === 'published_date')
                return (
                    new Date(a.published_date).getTime() -
                    new Date(b.published_date).getTime()
                );
            if (key === 'expiration_date')
                return (
                    new Date(a.expiration_date).getTime() -
                    new Date(b.expiration_date).getTime()
                );
            return 0;
        });
        setFilteredItems(sortedItems);
    };

    // Handle item click
    const handleItemClick = (itemId: string) => {
        router.push(`/pages/buyerviewitem?item_id=${itemId}`);
    };

    if (!isLoggedIn) return null; // Don't render anything until login status is checked

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header */}
            <Header
                title="Abey!"
                searchPlaceholder="Search items..."
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                links={[{ href: '/pages/buyer/recentlysold', label: 'View Recently Sold' }]}
                onNotificationClick={() => console.log('Notification Clicked')}
                onSettingsClick={() => window.location.href = '/pages/buyerProfile'}
            />

            {/* Hero Section */}
            <HeroSection products={products} />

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

export default HomePage;
