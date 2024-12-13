'use client';
import React, { useEffect, useState } from 'react';
import apiService from '../../../services/apiService';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';'jspdf-autotable';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ForensicReport = () => {
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [sellers, setSellers] = useState([]);
  const [buyers, setBuyers] = useState([]);

  useEffect(() => {
    apiService.get('/admin/generateForensicReport')
      .then((response) => {
        console.log(response);
        if (response.success) {
          setSellers(response.sellers.slice(0, 10)); // Limit to top 10 sellers
          setBuyers(response.buyers.slice(0, 10)); // Limit to top 10 buyers
          setSuccessMessage('Forensic report loaded successfully');
        } else {
          setError(response.message || 'Failed to fetch forensic report');
        }
      })
      .catch((err) => {
        console.error('Error fetching forensic report:', err);
        setError('An error occurred while fetching the forensic report');
      });
  }, []);

  const handleCloseSnackbar = () => {
    setError('');
    setSuccessMessage('');
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Forensic Report', 14, 20);

    let currentY = 30; // Initial Y position after the title

    // Top Sellers
    doc.setFontSize(12);
    doc.text('Top Sellers', 14, currentY);
    currentY += 10; // Move down for the table

    const sellersHead = [['Seller ID', 'Name', 'Items Sold', 'Total Commission']];
    const sellersBody = sellers.map((seller) => [
      seller.seller_id,
      seller.name,
      seller.items_sold,
      seller.total_commission,
    ]);
    autoTable(doc, {
      head: sellersHead,
      body: sellersBody,
      startY: currentY,
      didDrawPage: (data) => {
        currentY = data.cursor.y + 10; // Update currentY after the table
      },
    });

    currentY += 10;

    // Top Buyers
    doc.text('Top Buyers', 14, currentY);
    currentY += 10; // Move down for the table

    const buyersHead = [['Buyer ID', 'Name', 'Items Bought', 'Total Spent']];
    const buyersBody = buyers.map((buyer) => [
      buyer.buyer_id,
      buyer.name,
      buyer.items_bought,
      buyer.total_spent,
    ]);
    autoTable(doc, {
      head: buyersHead,
      body: buyersBody,
      startY: currentY,
      didDrawPage: (data) => {
        currentY = data.cursor.y + 10; // Update currentY after the table
      },
    });

    doc.save('Forensic_Report.pdf');
  };

  // Data for the graphs
  const sellerData = {
    labels: sellers.map((seller) => seller.name),
    datasets: [
      {
        label: 'Items Sold',
        data: sellers.map((seller) => seller.items_sold),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };

  const buyerData = {
    labels: buyers.map((buyer) => buyer.name),
    datasets: [
      {
        label: 'Items Bought',
        data: buyers.map((buyer) => buyer.items_bought),
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Forensic Report</h1>
        <button
          onClick={generatePDF}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Print Report
        </button>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Top Sellers</h2>
          <Bar
            data={sellerData}
            options={{ responsive: true, plugins: { legend: { position: 'top' } } }}
          />
        </div>
        <div>
          <table className="w-full border border-gray-300 bg-white shadow-md rounded-md">
            <thead className="bg-gray-200">
              <tr>
                <th className="py-2 px-4 border">Seller ID</th>
                <th className="py-2 px-4 border">Name</th>
                <th className="py-2 px-4 border">Items Sold</th>
                <th className="py-2 px-4 border">Total Commission</th>
              </tr>
            </thead>
            <tbody>
              {sellers.map((seller) => (
                <tr key={seller.seller_id}>
                  <td className="py-2 px-4 border">{seller.seller_id}</td>
                  <td className="py-2 px-4 border">{seller.name}</td>
                  <td className="py-2 px-4 border">{seller.items_sold}</td>
                  <td className="py-2 px-4 border">{seller.total_commission}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Top Buyers</h2>
          <Bar
            data={buyerData}
            options={{ responsive: true, plugins: { legend: { position: 'top' } } }}
          />
        </div>
        <div>
          <table className="w-full border border-gray-300 bg-white shadow-md rounded-md">
            <thead className="bg-gray-200">
              <tr>
                <th className="py-2 px-4 border">Buyer ID</th>
                <th className="py-2 px-4 border">Name</th>
                <th className="py-2 px-4 border">Items Bought</th>
                <th className="py-2 px-4 border">Total Spent</th>
              </tr>
            </thead>
            <tbody>
              {buyers.map((buyer) => (
                <tr key={buyer.buyer_id}>
                  <td className="py-2 px-4 border">{buyer.buyer_id}</td>
                  <td className="py-2 px-4 border">{buyer.name}</td>
                  <td className="py-2 px-4 border">{buyer.items_bought}</td>
                  <td className="py-2 px-4 border">{buyer.total_spent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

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
    </div>
  );
};

export default ForensicReport;
