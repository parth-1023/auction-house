'use client';
import React, { useEffect, useState } from 'react';
import apiService from '../../../services/apiService';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import 'tailwindcss/tailwind.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const AuctionHouseReport = () => {
  const [dailyData, setDailyData] = useState({ dates: [], commissions: [] });
  const [monthlyData, setMonthlyData] = useState({ months: [], commissions: [] });
  const [yearlyData, setYearlyData] = useState({ years: [], commissions: [] });
  const [totalCommission, setTotalCommission] = useState(0);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    apiService
      .get('/admin/generate_auction_report')
      .then((response) => {
        if (response.success && Array.isArray(response.report)) {
          processReportData(response.report);
          setTotalCommission(response.total_commission);
          setSuccessMessage('Auction house report loaded successfully');
        } else {
          setError(response.message || 'Failed to fetch auction house report');
        }
      })
      .catch((err) => {
        setError(
          err.response?.data?.message || 'An error occurred while fetching the auction house report'
        );
      });
  }, []);

  const processReportData = (data) => {
    const daily = data.reduce((acc, item) => {
      if (item.auction_date) {
        const date = item.auction_date.split('T')[0];
        acc[date] = (acc[date] || 0) + parseFloat(item.commission_earned || 0);
      }
      return acc;
    }, {});

    setDailyData({
      dates: Object.keys(daily),
      commissions: Object.values(daily),
    });
  };

  const createOptions = (title) => ({
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: title },
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">Auction House Report</h1>

      {error && <MuiAlert severity="error">{error}</MuiAlert>}
      {successMessage && <MuiAlert severity="success">{successMessage}</MuiAlert>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">All-Time Total Commission</h2>
          <p className="text-5xl font-bold text-gray-800">${totalCommission}</p>
        </div>
      </div>
    </div>
  );
};

export default AuctionHouseReport;
