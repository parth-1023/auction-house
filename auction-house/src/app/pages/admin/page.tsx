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

// Register Chart.js components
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
  const [allTimeData, setAllTimeData] = useState(0);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    apiService
      .get('/admin/generate_auction_report')
      .then((response) => {
        if (response.success && Array.isArray(response.report)) {
          processReportData(response.report);
          setSuccessMessage('Auction house report loaded successfully');
        } else {
          setError(response.message || 'Failed to fetch auction house report');
        }
      })
      .catch((err) => {
        console.error('Error fetching auction house report:', err);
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

    const monthly = data.reduce((acc, item) => {
      if (item.auction_date) {
        const month = item.auction_date.split('-').slice(0, 2).join('-');
        acc[month] = (acc[month] || 0) + parseFloat(item.commission_earned || 0);
      }
      return acc;
    }, {});

    setMonthlyData({
      months: Object.keys(monthly),
      commissions: Object.values(monthly),
    });

    const yearly = data.reduce((acc, item) => {
      if (item.auction_date) {
        const year = item.auction_date.split('-')[0];
        acc[year] = (acc[year] || 0) + parseFloat(item.commission_earned || 0);
      }
      return acc;
    }, {});

    setYearlyData({
      years: Object.keys(yearly),
      commissions: Object.values(yearly),
    });

    const allTime = data.reduce(
      (acc, item) => acc + parseFloat(item.commission_earned || 0),
      0
    );
    setAllTimeData(allTime);
  };

  const handleCloseSnackbar = () => {
    setError('');
    setSuccessMessage('');
  };

  const createOptions = (title: string) => ({
    responsive: true,
    plugins: {
      legend: { position: 'top' as const },
      title: { display: true, text: title },
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">Auction House Report</h1>

      {error && (
        <Snackbar
          open={!!error}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <MuiAlert onClose={handleCloseSnackbar} severity="error" sx={{ width: '100%' }}>
            {error}
          </MuiAlert>
        </Snackbar>
      )}

      {successMessage && (
        <Snackbar
          open={!!successMessage}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <MuiAlert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
            {successMessage}
          </MuiAlert>
        </Snackbar>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Daily Commission Report</h2>
          {dailyData.dates.length > 0 ? (
            <Line
              options={createOptions('Daily Commission Report')}
              data={{
                labels: dailyData.dates,
                datasets: [
                  {
                    label: 'Commission Earned ($)',
                    data: dailyData.commissions,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.2)',
                  },
                ],
              }}
            />
          ) : (
            <p className="text-gray-500">No data available for daily report</p>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Monthly Commission Report</h2>
          {monthlyData.months.length > 0 ? (
            <Bar
              options={createOptions('Monthly Commission Report')}
              data={{
                labels: monthlyData.months,
                datasets: [
                  {
                    label: 'Commission Earned ($)',
                    data: monthlyData.commissions,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.2)',
                  },
                ],
              }}
            />
          ) : (
            <p className="text-gray-500">No data available for monthly report</p>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Yearly Commission Report</h2>
          {yearlyData.years.length > 0 ? (
            <Bar
              options={createOptions('Yearly Commission Report')}
              data={{
                labels: yearlyData.years,
                datasets: [
                  {
                    label: 'Commission Earned ($)',
                    data: yearlyData.commissions,
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, 0.2)',
                  },
                ],
              }}
            />
          ) : (
            <p className="text-gray-500">No data available for yearly report</p>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6 flex flex-col justify-center items-center">
          <h2 className="text-xl font-bold mb-4">All-Time Total Commission</h2>
          <p className="text-5xl font-bold text-gray-800">
            ${allTimeData.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuctionHouseReport;
