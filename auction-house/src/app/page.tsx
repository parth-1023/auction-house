import Image from "next/image";

export default function Home() {
  return (
    <main>
      <h1>Welcome to the Auction House</h1>
      <Image
        src="/auction-house.jpg"
        alt="Auction House"
        width={1000}
        height={500}
      />
    </main>
  );
}
