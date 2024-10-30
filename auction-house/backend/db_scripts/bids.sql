create table auction_house.bids (
	bid_id int4 not null,
	amount int4 null,
	datePalced date not null,
	constraint buyer_id foreign key (bid_id) references auction_house.buyer(buyer_id),
	constraint seller_id foreign key (bid_id) references auction_house.sellers(seller_id)
	
);


CREATE SEQUENCE bid_id_seq; 
ALTER TABLE auction_house.bid ALTER COLUMN bid_id SET DEFAULT nextval('bid_id_seq');
