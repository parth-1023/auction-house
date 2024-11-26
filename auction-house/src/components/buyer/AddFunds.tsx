import React from 'react';
import { handleAddFunds } from '../../app/pages/buyerProfile/controllers';
import { ProfileModel } from '../../app/pages/buyerProfile/model';
import { on } from 'events';

interface AddFundsProps {
    onClose: () => void; // Prop for closing the modal
    profileModel: ProfileModel; // Prop for profile model
}

const AddFunds: React.FC<AddFundsProps> = ({ onClose, profileModel }) => {
    return (
        <div className="fixed inset-0 flex items-center justify-center z-50">
            <div className="fixed inset-0 bg-black opacity-50"></div>
            <div className="relative w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow sm:p-6 dark:bg-gray-800 dark:border-gray-700">
                <button
                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                    onClick={onClose} // Use the onClose prop
                >
                    &times;
                </button>
                <h5 className="mb-3 text-base font-semibold text-gray-900 md:text-xl dark:text-white">
                    Add Funds
                </h5>
                <p className="text-sm font-normal text-gray-500 dark:text-gray-400">
                    Enter the amount you want to add to your wallet.
                </p>
                <div className="my-4">
                    <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        placeholder="Amount"
                        className="w-full p-2 mb-3 text-base text-gray-900 bg-gray-50 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                    />
                    <button className="w-full px-4 py-2 text-base font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus:ring-blue-800" onClick={() => {
                        const amountInput = document.querySelector('input[type="text"]') as HTMLInputElement;
                        const amount = parseInt(amountInput.value, 10);
                        handleAddFunds(amount, profileModel);
                        onClose();
                    }}
                    >
                        Add Funds
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddFunds;
