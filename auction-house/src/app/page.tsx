"use client";

import React from "react";
import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import { useRouter } from "next/navigation";

const CustomButton = styled(Button)({
  color: "#ffffff",
  backgroundColor: "rgba(0, 0, 255, 0.3)",
  border: "2px solid #ffffff",
  fontSize: "1rem",
  fontWeight: "bold",
  padding: "10px 20px",
  borderRadius: "5px",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: "rgba(0, 0, 255, 0.6)",
    borderColor: "#ffffff",
  },
});

export default function Home() {
  const router = useRouter();

  return (
    <main
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <img
        src="https://betterworld.org/_astro/bidding-hands_2XbOY.jpg"
        alt="Auction House"
        style={{
          width: "100vw",
          height: "100vh",
          objectFit: "cover",
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(2px)",
          zIndex: 1,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          color: "white",
          textAlign: "center",
          zIndex: 2,
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            fontWeight: "bold",
            textShadow: "2px 2px 8px rgba(0, 0, 0, 0.7)",
          }}
        >
          Welcome to the Auction House
        </h1>

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            gap: "20px",
            justifyContent: "center",
          }}
        >
          <CustomButton onClick={() => router.push("/pages/signIn")}>
            Sign In
          </CustomButton>
          <CustomButton onClick={() => router.push("/pages/signUp")}>
            Sign Up
          </CustomButton>
        </div>
      </div>
    </main>
  );
}
