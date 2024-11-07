CREATE TABLE auction_house.items (
	item_id int4 DEFAULT nextval('item_id_seq'::regclass) NOT NULL,
	"name" varchar(200) NULL,
	description varchar(600) NOT NULL,
	initial_price int4 NULL,
	image_url varchar NULL,
	published_date timestamp NOT NULL,
	highest_bid int4 NULL,
	status varchar(200) NULL,
	winner int4 NULL,
	expiration_date timestamp NOT NULL,
	seller_id int4 NULL,
	buyer_id int4 NULL,
	CONSTRAINT item_pkey PRIMARY KEY (item_id)
);


ALTER TABLE auction_house.items ADD CONSTRAINT fk_buyer_id FOREIGN KEY (buyer_id) REFERENCES auction_house.buyers(buyer_id);
ALTER TABLE auction_house.items ADD CONSTRAINT fk_seller_id FOREIGN KEY (seller_id) REFERENCES auction_house.sellers(seller_id);