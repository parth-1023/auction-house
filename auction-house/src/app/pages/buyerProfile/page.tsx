'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

import { ProfileModel } from './model';
import BuyerDashboard from '../../../components/buyer/BuyerDashboard';
import ForbiddenErrorPage from '../../../components/buyer/ForbiddenErrorPage';
import AddFunds from '../../../components/buyer/AddFunds';

import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

const instance = axios.create({
    baseURL: 'https://co25jjw190.execute-api.us-east-1.amazonaws.com/auctionHouse',
});

const fetchProfileData = async () => {
    try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : '';
        let profileData = await instance.get("/buyer/profileInfo", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return profileData.data.data;
    }
    catch (error) {
        console.log(error);
        return null;
    }
};

export function ProfilePage() {
    const [profileModel, setProfileModel] = useState<ProfileModel | null>(null);
    const [loading, setLoading] = useState(true);
    const [showAddFunds, setShowAddFunds] = useState(false); // State for AddFunds visibility

    useEffect(() => {
        fetchProfileData().then((data) => {
            console.log(data);
            setProfileModel(new ProfileModel(data));
            setLoading(false);
        }).catch((error) => {
            console.log('Error fetching profile data:', error);
            setLoading(false);
        });
    }, []);

    const handleCloseAddFunds = () => {
        setShowAddFunds(false); // Close the modal
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!profileModel) {
        return <ForbiddenErrorPage />;
    }

    console.log(profileModel);

    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            {showAddFunds && <AddFunds onClose={handleCloseAddFunds} profileModel={profileModel} />} {/* Pass the onClose handler */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '0px 100px' }}>
                <div><p>Hey, {profileModel.name}</p></div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '20px' }}>
                    <div>Total Balance: {profileModel.funds}$</div>
                    <div>
                        <button
                            onClick={() => setShowAddFunds(true)} // Show AddFunds modal
                            className="rounded-full bg-green-500 text-white px-4 py-2 flex items-center justify-center">
                            Add Funds
                        </button>
                    </div>
                </div>
            </div>
            <hr style={{ margin: '20px 70px' }} />
            <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', margin: '20px 120px', gap: '30px' }}>
                <div style={{ borderRadius: '50%', overflow: 'hidden', width: 60, height: 60 }}>
                    <img src="https://testingcalcbucket24.s3.us-east-2.amazonaws.com/user.png" alt="Custom Icon" style={{ width: '100%', height: '100%' }} />
                </div>

                <div>
                    <div>{profileModel.name}</div>
                    <div>{profileModel.email}</div>
                </div>
            </div>
            <BuyerDashboard activeBids={profileModel.activeBids} pastPurchases={profileModel.pastPurchases} />
        </div>
    );
}


export default ProfilePage;
