import React, { useState } from 'react';

interface SortOption {
    label: string;
    value: string;
}

interface SortDropdownProps {
    options: SortOption[];
    onSort: (value: string) => void;
    buttonLabel?: string;
}

const SortDropdown: React.FC<SortDropdownProps> = ({
    options,
    onSort,
    buttonLabel = 'Sort by',
}) => {
    const [showDropdown, setShowDropdown] = useState(false);

    return (
        <div className="relative">
            {/* Sort Button */}
            <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded"
            >
                {buttonLabel}
            </button>

            {/* Dropdown Options */}
            {showDropdown && (
                <>
                    <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded p-4 z-50">
                        {options.map((option) => (
                            <button
                                key={option.value}
                                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                onClick={() => {
                                    onSort(option.value);
                                    setShowDropdown(false);
                                }}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setShowDropdown(false)}
                    ></div>
                </>
            )}
        </div>
    );
};

export default SortDropdown;
