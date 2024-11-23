'use client';
import React, { useState, useEffect } from "react";
import 'tailwindcss/tailwind.css';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
import AutorenewOutlinedIcon from '@mui/icons-material/AutorenewOutlined';
import SettingsIcon from '@mui/icons-material/Settings';
import apiService from '../../services/apiService';
import { useRouter } from 'next/navigation';

const HomePage = () => {
    const [items, setItems] = useState<any[]>([]);
    const [filteredItems, setFilteredItems] = useState<any[]>([]);
    const [timeLeft, setTimeLeft] = useState<Record<string, string>>({});
    const [searchTerm, setSearchTerm] = useState("");
    const [successMessage, setSuccessMessage] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [showDropdown, setShowDropdown] = useState(false);
    const [showSortOptions, setShowSortOptions] = useState(false);
    const [currentTab, setCurrentTab] = useState<'active' | 'sold'>('active');

    const router = useRouter();

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const data = await apiService.get('/buyer/activeItems');
                setItems(data.active_items);
                setFilteredItems(data.active_items);
            } catch (err) {
                console.error(err);
                setError('Failed to fetch items');
            } finally {
                setIsLoading(false);
            }
        };
        fetchItems();
    }, []);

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

    useEffect(() => {
        const updateTimeLeft = () => {
            const updatedTimeLeft: Record<string, string> = {};
            filteredItems.forEach(item => {
                updatedTimeLeft[item.id] = calculateTimeLeft(item.expiration_date);
            });
            setTimeLeft(updatedTimeLeft);
        };
        const interval = setInterval(updateTimeLeft, 1000);
        updateTimeLeft(); // Initial calculation
        return () => clearInterval(interval); // Cleanup interval
    }, [filteredItems]);

    const sortItems = (key: string) => {
        const sortedItems = [...filteredItems].sort((a, b) => {
            if (key === "price") return b.max_price - a.max_price;
            if (key === "published_date") return new Date(a.published_date).getTime() - new Date(b.published_date).getTime();
            if (key === "expiration_date") return new Date(a.expiration_date).getTime() - new Date(b.expiration_date).getTime();
            return 0;
        });
        setFilteredItems(sortedItems);
        setShowSortOptions(false);
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="relative flex justify-between items-center p-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md">
                <div className="text-2xl font-bold">Abey!</div>
                <div className="relative flex items-center w-full max-w-[500px]">
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-1 pl-10 pr-4 py-2 border border-gray-300 rounded-full text-black placeholder-gray-500 transition-all duration-300 ease-in-out focus:w-[300px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 hover:border-blue-300"
                    />
                    <span className="absolute left-3 text-gray-400">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm0 0l6 6"
                            />
                        </svg>
                    </span>
                </div>

                <a
                    href="/pages/buyer/recentlysold" // Adjust this to your routing path
                    className="text-sm font-medium hover:text-black"
                >
                    View Recently Sold
                </a>
                <div className="flex space-x-4">

                    <button className="text-2xl">
                        <NotificationsIcon className="text-yellow-500 w-8 h-8" />
                    </button>
                    <button onClick={() => setShowDropdown(!showDropdown)} className="text-2xl">
                        <PersonIcon className="text-black w-8 h-8" />
                    </button>
                </div>
                {showDropdown && (
                    <>
                        <div className="absolute top-16 right-4 bg-white shadow-lg rounded z-50 flex flex-col">
                            <button className="flex items-center px-4 py-2 hover:bg-gray-100 space-x-2">
                                <SettingsIcon className="text-blue-500 w-6 h-6" />
                                <span className="text-black">Settings</span>
                            </button>
                            <a href="/pages/buyer" className="flex items-center px-4 py-2 hover:bg-gray-100 space-x-2">
                                <LogoutIcon className="text-red-500 w-6 h-6" />
                                <span className="text-black">Logout</span>
                            </a>
                        </div>
                        <div
                            className="fixed inset-0 z-40"
                            onClick={() => setShowDropdown(false)}
                        ></div>
                    </>
                )}
            </header>

            <section className="relative w-full h-[50vh] flex justify-center items-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50"></div>
                <img
                    src="https://www.apple.com/euro/iphone-16-pro/a/screens_alt/images/overview/product-viewer/iphone-pro/all_colors__fdpduog7urm2_xlarge.jpg"
                    alt="Hero"
                    className="w-full h-full object-cover object-top"
                />
            </section>
            <div className="relative p-4 bg-gray-100 flex justify-between items-center">

                <div className="flex items-center space-x-4">
                    <button
                        onClick={() => setShowSortOptions(!showSortOptions)}
                        className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded"
                    >
                        Sort by
                    </button>
                    {showSortOptions && (
                        <>
                            <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded p-4 z-50">
                                <button
                                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                    onClick={() => sortItems("published_date")}
                                >
                                    Published Date
                                </button>
                                <button
                                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                    onClick={() => sortItems("expiration_date")}
                                >
                                    Expiration Date
                                </button>
                                <button
                                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                    onClick={() => sortItems("price")}
                                >
                                    Highest Bid
                                </button>
                            </div>
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setShowSortOptions(false)}
                            ></div>
                        </>
                    )}
                </div>
                <div className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded shadow-md">
                    <p className="text-gray-700 font-semibold">
                        Recently Sold Items:
                    </p>
                    <p className="text-black-500">
                        {filteredItems.length}
                    </p>
                    <p className="text-black-500">
                        / {items.length}
                    </p>
                </div>
            </div>
            {isLoading ? (
                <div className="flex items-center justify-center h-[50vh]">
                    <AutorenewOutlinedIcon className="animate-spin h-[100px] w-[100px] text-green-500" />
                </div>
            ) : filteredItems.length === 0 ? (
                <p className="text-center text-gray-500">No items available matching the search.</p>
            ) : (
                <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-6 p-6">
                    {filteredItems.map((item, index) => (
                        <div
                            key={item.id || index}  // Fallback to index if item.id is not unique or undefined
                            className="border border-gray-300 rounded p-4 bg-white text-center transition transform hover:scale-105 hover:shadow-lg"
                            onClick={() => router.push(`/pages/buyer/view-item/${item.id}`)}
                        >
                            <img
                                src={item.image_url}
                                alt={item.name}
                                className="w-full h-48 object-cover mb-4 rounded"
                            />
                            <p className="font-medium">{item.name}</p>
                            <p className="text-gray-500">Highest bid: {item.max_price}</p>
                            <p className="text-gray-500">
                                Published on: {new Date(item.published_date).toLocaleDateString()}
                            </p>
                            <p className="text-gray-500">
                                Time left: {timeLeft[item.id] || "Calculating..."}
                            </p>
                        </div>
                    ))}
                </div>

            )}
        </div>
    );
};

export default HomePage;