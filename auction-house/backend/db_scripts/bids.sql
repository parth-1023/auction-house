CREATE TABLE auction_house.bids (
	bid_id int4 DEFAULT nextval('bid_id_seq'::regclass) NOT NULL,
	amount int4 NULL,
	datepalced date NOT NULL
);



ALTER TABLE auction_house.bids ADD CONSTRAINT buyer_id FOREIGN KEY (bid_id) REFERENCES auction_house.buyers(buyer_id);
ALTER TABLE auction_house.bids ADD CONSTRAINT seller_id FOREIGN KEY (bid_id) REFERENCES auction_house.sellers(seller_id);