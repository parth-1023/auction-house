"use client";

import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';

const CustomButton = styled(Button)({
  color: '#ffffff', // White text color
  backgroundColor: 'rgba(0, 0, 255, 0.3)', // Semi-transparent blue background
  border: '2px solid #ffffff', // White border for contrast
  fontSize: '1rem',
  fontWeight: 'bold',
  padding: '10px 20px',
  borderRadius: '5px',
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: 'rgba(0, 0, 255, 0.6)', // Darker semi-transparent blue on hover
    borderColor: '#ffffff', // Keep border color consistent
  },
});

export default function Home() {
  return (
    <main style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <img
        src="https://betterworld.org/_astro/bidding-hands_2XbOY.jpg"
        alt="Auction House"
        style={{
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: 0,
        }}
      />

      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(255, 255, 255, 0.2)', 
        backdropFilter: 'blur(2px)', 
        zIndex: 1,
      }} />

      <div style={{
        position: 'absolute',
        top: '20%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        color: 'white',
        textAlign: 'center',
        zIndex: 2,
      }}>
        <h1 style={{
          fontSize: '3rem',
          fontWeight: 'bold',
          textShadow: '2px 2px 8px rgba(0, 0, 0, 0.7)',
        }}>
          Welcome to the Auction House
        </h1>

        <div style={{
          marginTop: '20px',
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
        }}>
          <CustomButton onClick={() => (window.location.href = "/pages/signIn")}>
            Sign In
          </CustomButton>

          <CustomButton onClick={() => (window.location.href = "/pages/signUp")}>
            Sign Up
          </CustomButton>
        </div>
      </div>
    </main>
  );
}
