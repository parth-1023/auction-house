import React from 'react';
import 'swiper/swiper-bundle.css';
import 'swiper/css/navigation';
import Card from './card';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

interface ActiveBidsProps {
    bids: {
        name: string;
        your_bid: number;
        current_bid: number;
        image_url: string;
        item_id: number;
        is_buy_now: boolean;
        initial_price: number;
    }[];
}

const ActiveBids: React.FC<ActiveBidsProps> = ({ bids }) => {
    console.log(bids);
    return (
        <div >
            <Swiper
                spaceBetween={10}
                slidesPerView={2}
                navigation
                modules={[Navigation]}
                style={{ paddingLeft: 90, paddingRight: 90 }}
            >
                {bids.map((bid, index) => (
                    <SwiperSlide key={index}>
                        <Card
                            name={bid.name}
                            yourBid={bid.your_bid}
                            currentBid={bid.current_bid}
                            imageUrl={bid.image_url}
                            itemId={bid.item_id}
                            is_buy_now={false} // or appropriate value
                            initial_price={0} // or appropriate value
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default ActiveBids;