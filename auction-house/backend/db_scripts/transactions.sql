CREATE TABLE auction_house."transactions" (
	transaction_id int4 NOT NULL,
	amount int4 NULL,
	"date" date NOT NULL,
	CONSTRAINT transaction_pkey PRIMARY KEY (transaction_id),
	CONSTRAINT buyer_id FOREIGN KEY (transaction_id) REFERENCES auction_house.buyer(buyer_id),
	CONSTRAINT item_id FOREIGN KEY (transaction_id) REFERENCES auction_house.item(item_id),
	CONSTRAINT seller_id FOREIGN KEY (transaction_id) REFERENCES auction_house.sellers(seller_id)
);