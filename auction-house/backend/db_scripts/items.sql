CREATE TABLE auction_house.items (
	item_id int4 NOT NULL,
	"name" varchar(20) NULL,
	description varchar(20) NOT NULL,
	intial_price int4 NULL,
	image_url varchar NULL,
	published_date date NOT NULL,
	highest_bid int4 NULL,
	status varchar(20) NULL,
	winner int4 NULL,
	expiration_date date NOT NULL,
	CONSTRAINT item_pkey PRIMARY KEY (item_id),
	CONSTRAINT buyer_id FOREIGN KEY (item_id) REFERENCES auction_house.buyer(buyer_id)
);


CREATE SEQUENCE item_id_seq; 
ALTER TABLE auction_house.item ALTER COLUMN item_id SET DEFAULT nextval('item_id_seq');

