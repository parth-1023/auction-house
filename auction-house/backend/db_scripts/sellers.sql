CREATE TABLE auction_house.sellers (
	seller_id int4 NOT NULL,
	"name" varchar(20) NULL,
	email varchar(20) NOT NULL,
	"password" varchar NOT NULL,
	account_status varchar(20) NULL,
	funds int4 NULL,
	CONSTRAINT sellers_pkey PRIMARY KEY (seller_id),
	CONSTRAINT unique_email UNIQUE (email)
);

CREATE SEQUENCE seller_id_seq OWNED BY auction_house.sellers.seller_id;
ALTER TABLE auction_house.sellers ALTER COLUMN seller_id SET DEFAULT nextval('seller_id_seq');