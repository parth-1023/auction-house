import React, { useState, useEffect } from 'react';

const HeroSection = ({ products }: { products: { image: string; name: string }[] }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
        }, 5000); // Change image every 5 seconds

        return () => clearInterval(interval); // Cleanup interval on unmount
    }, [products]);

    return (
        <section className="relative w-full h-[50vh] flex justify-center items-center overflow-hidden">
            {/* Background Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50"></div>

            {/* Dynamic Image */}
            <img
                src={products[currentIndex]?.image}
                alt={products[currentIndex]?.name}
                className="w-full h-full object-contain transition-opacity duration-500"
            />

            {/* Image Info */}
            <div className="absolute bottom-8 left-8 text-white z-10">
                <h2 className="text-3xl font-bold">{products[currentIndex]?.name}</h2>
                <p className="mt-2 text-lg opacity-75">Check out Black Friday deals!</p>
            </div>

            {/* Navigation Dots */}
            <div className="absolute bottom-4 flex space-x-2">
                {products.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full ${index === currentIndex ? 'bg-white' : 'bg-gray-400'}`}
                    ></button>
                ))}
            </div>
        </section>
    );
};

export default HeroSection;
