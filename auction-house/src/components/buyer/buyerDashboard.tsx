'use client';
import React, { useState, useEffect } from "react";
import 'tailwindcss/tailwind.css';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
import AutorenewOutlinedIcon from '@mui/icons-material/AutorenewOutlined';
import apiService from '../../services/apiService';
import { useRouter } from 'next/navigation';

const HomePage = () => {
    const [items, setItems] = useState<any[]>([]);
    const [filteredItems, setFilteredItems] = useState<any[]>([]);  // State for filtered items
    const [searchTerm, setSearchTerm] = useState("");  // State for search term
    const [successMessage, setSuccessMessage] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [showDropdown, setShowDropdown] = useState(false);
    const [showSortOptions, setShowSortOptions] = useState(false);
    const router = useRouter();

    // Fetch Items
    useEffect(() => {
        const fetchItems = async () => {
            try {
                const data = await apiService.get('/buyer/activeItems');
                setItems(data.active_items);
                setFilteredItems(data.active_items); // Set initial items to filtered items
            } catch (err) {
                console.error(err);
                setError('Failed to fetch items');
            } finally {
                setIsLoading(false);
            }
        };
        fetchItems();
    }, []);

    // Filter items based on search term
    useEffect(() => {
        if (searchTerm === "") {
            setFilteredItems(items);  // If no search term, show all items
        } else {
            const filtered = items.filter(item =>
                item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.description?.toLowerCase().includes(searchTerm.toLowerCase())  // If description exists
            );
            setFilteredItems(filtered);
        }
    }, [searchTerm, items]);

    // Close Snackbar
    const handleCloseSnackbar = () => {
        setError('');
        setSuccessMessage('');
    };

    // Calculate Time Left
    const calculateTimeLeft = (expirationDate: string): string => {
        const now = new Date().getTime();
        const expiry = new Date(expirationDate).getTime();
        const difference = expiry - now;

        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((difference / (1000 * 60)) % 60);
            return `${days}d ${hours}h ${minutes}m`;
        }
        return "Expired";
    };

    // Sort Items
    const sortItems = (key: string) => {
        const sortedItems = [...filteredItems].sort((a, b) => {
            if (key === "price") return b.max_price - a.max_price;
            if (key === "published_date") return new Date(a.published_date).getTime() - new Date(b.published_date).getTime();
            if (key === "expiration_date") return new Date(a.expiration_date).getTime() - new Date(b.expiration_date).getTime();
            return 0;
        });
        setFilteredItems(sortedItems);
        setShowSortOptions(false); // Close the dropdown
    };

    return (
        <div>
            {/* Header */}
            <header className="relative flex justify-between items-center p-4 bg-sky-300 border-b border-gray-300">
                <div className="text-2xl font-bold text-orange-500">Abey!</div>

                {/* Search Bar with Icon */}
                <div className="relative flex items-center w-full max-w-[500px]">
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchTerm}  // Bind the input to searchTerm
                        onChange={(e) => setSearchTerm(e.target.value)}  // Update searchTerm on change
                        className="flex-1 pl-10 pr-4 py-2 border border-gray-300 rounded-full transition-all duration-300 ease-in-out focus:w-[300px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 hover:border-blue-300"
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

                <div className="flex space-x-4">
                    <button className="text-2xl">
                        <NotificationsIcon className="text-yellow-500 w-8 h-8" />
                    </button>
                    <button onClick={() => setShowDropdown(!showDropdown)} className="text-2xl">
                        <PersonIcon className="text-black-500 w-8 h-8" />
                    </button>
                </div>

                {showDropdown && (
                    <div className="absolute top-16 right-4 bg-white shadow-lg rounded z-50 flex flex-col">
                        <button className="flex items-center px-4 py-2 hover:bg-gray-100 space-x-2">
                            ⚙️<span>Settings</span>
                        </button>
                        <a href="/pages/buyer" className="flex items-center px-4 py-2 hover:bg-gray-100 space-x-2">
                            <LogoutIcon className="text-red-500 w-4 h-4" />
                            <span>Logout</span>
                        </a>
                    </div>
                )}
            </header>

            {/* Hero Section */}
            <section className="relative w-full h-[50vh] flex justify-center items-center overflow-hidden">
                <button className="w-full h-full border-none p-0">
                    <img
                        src="https://www.apple.com/euro/iphone-16-pro/a/screens_alt/images/overview/product-viewer/iphone-pro/all_colors__fdpduog7urm2_xlarge.jpg"
                        alt="Hero"
                        className="w-full h-full object-cover object-top"
                    />
                </button>
            </section>

            {/* Sort Dropdown */}
            <div className="relative p-4 bg-gray-100">
                <button
                    onClick={() => setShowSortOptions(!showSortOptions)}
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                >
                    Sort by
                </button>
                {showSortOptions && (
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
                )}
            </div>

            {/* Items Grid */}
            {isLoading ? (
                <div className="fixed inset-0 flex items-center justify-center z-50">
                    <AutorenewOutlinedIcon className="animate-spin h-[100px] w-[100px] text-blue-500" />
                </div>
            ) : filteredItems.length === 0 ? (
                <p className="text-center text-gray-500">No items available matching the search.</p>
            ) : (
                <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-6 p-6">
                    {filteredItems.map((item, index) => (
                        <div
                            key={index}
                            className="border border-gray-300 rounded p-4 bg-white text-center transition transform hover:scale-105 hover:shadow-lg"
                            style={{ minHeight: '300px' }}
                            onClick={() => router.push(`/pages/buyer/view-item/${item.id}`)}
                        >
                            <img
                                src={item.image_url}
                                alt={item.name}
                                className="w-full h-48 object-cover mb-4"
                            />
                            <p className="font-medium">{item.name}</p>
                            <p className="text-gray-500">Highest bid: {item.max_price}</p>
                            <p className="text-gray-500">
                                Time left: {calculateTimeLeft(item.expiration_date)}
                            </p>
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
};

export default HomePage;
