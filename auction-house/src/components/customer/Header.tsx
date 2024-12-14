'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; // Import the useRouter hook
import NotificationsIcon from '@mui/icons-material/Notifications';
import KeyIcon from '@mui/icons-material/Key';
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

interface HeaderProps {
    title: string;
    searchPlaceholder?: string;
    searchTerm: string;
    setSearchTerm: (value: string) => void;
    links?: { href: string; label: string }[];
    onNotificationClick?: () => void;
    onSettingsClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({
    title,
    searchPlaceholder = 'Search...',
    searchTerm,
    setSearchTerm,
    links = [],
    //onNotificationClick,
    onSettingsClick,
}) => {
    const [showDropdown, setShowDropdown] = useState(false);
    const router = useRouter(); // Initialize the router for navigation


    const handleSignUp = () => {
        localStorage.setItem('token', ''); // Clear the token
        router.push('/pages/signUp'); // Redirect to the base page
    };
    const onNotificationClick = () => {
        router.push("/pages/admin"); // Replace with your actual route
      };

    return (
        <header className="relative flex justify-between items-center p-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md">
            {/* Title */}
            <div className="text-2xl font-bold">{title}</div>

            {/* Search Bar */}
            <div className="relative flex items-center w-full max-w-[500px]">
                <input
                    type="text"
                    placeholder={searchPlaceholder}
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

            {/* Links */}
            <div className="flex space-x-4">
                {links.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        className="text-sm font-medium hover:text-black"
                    >
                        {link.label}
                    </a>
                ))}
            </div>

            {/* Icons */}
            <div className="flex space-x-4">
                <button className="text-2xl" onClick={onNotificationClick}>
                    <NotificationsIcon className="text-yellow-500 w-8 h-8" />
                </button>
                <button
                    className="text-2xl"
                    onClick={() => setShowDropdown(!showDropdown)}
                >
                    <AccountCircleIcon className="text-black w-8 h-8" />
                </button>
            </div>

            {/* Dropdown */}
            {showDropdown && (
                <>
                    <div className="absolute top-16 right-4 bg-white shadow-lg rounded z-50 flex flex-col">
                        <button
                            className="flex items-center px-4 py-2 hover:bg-gray-100 space-x-2"
                            onClick={onSettingsClick}
                        >
                            <KeyIcon className="text-blue-500 w-6 h-6" />
                            <span className="text-black">Sign In</span>
                        </button>
                        <button
                            className="flex items-center px-4 py-2 hover:bg-gray-100 space-x-2"
                            onClick={handleSignUp}
                        >
                            <MeetingRoomIcon className="text-red-500 w-6 h-6" />
                            <span className="text-black">Sign Up</span>
                        </button>
                    </div>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setShowDropdown(false)}
                    ></div>
                </>
            )}
        </header>
    );
};

export default Header;
