import React from 'react';
import 'swiper/swiper-bundle.css';
import 'swiper/css/navigation';
import Card from './card';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

interface PastPurchasesProps {
    purchases: {
        name: string;
        your_bid: number;
        image_url: string;
        item_id: number;
        is_buy_now: boolean;
        initial_price: number;
    }[];
}

const PastPurchases: React.FC<PastPurchasesProps> = ({ purchases }) => {
    console.log(purchases);
    return (
        <div>
            <Swiper
                spaceBetween={10}
                slidesPerView={2}
                navigation
                modules={[Navigation]}
                style={{ paddingLeft: 90, paddingRight: 90 }}
            >
                {purchases.map((purchase, index) => (
                    <SwiperSlide key={index}>
                        <Card
                            name={purchase.name}
                            yourBid={purchase.your_bid}
                            currentBid={purchase.your_bid}
                            imageUrl={purchase.image_url}
                            itemId={purchase.item_id}
                            is_buy_now={purchase.is_buy_now}
                            initial_price={purchase.initial_price}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default PastPurchases;