CREATE TABLE auction_house.transactions (
	transaction_id int4 NOT NULL,
	amount int4 NULL,
	"date" timestamp NOT NULL,
	CONSTRAINT transaction_pkey PRIMARY KEY (transaction_id)
);


ALTER TABLE auction_house.transactions ADD CONSTRAINT buyer_id FOREIGN KEY (transaction_id) REFERENCES auction_house.buyers(buyer_id);
ALTER TABLE auction_house.transactions ADD CONSTRAINT item_id FOREIGN KEY (transaction_id) REFERENCES auction_house.items(item_id);
ALTER TABLE auction_house.transactions ADD CONSTRAINT seller_id FOREIGN KEY (transaction_id) REFERENCES auction_house.sellers(seller_id);