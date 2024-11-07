
CREATE TABLE auction_house.buyers (
	buyer_id int4 DEFAULT nextval('buyer_id_seq'::regclass) NOT NULL,
	"name" varchar(200) NULL,
	email varchar(200) NOT NULL,
	"password" varchar NOT NULL,
	account_status varchar(200) NULL,
	funds int4 NULL,
	CONSTRAINT buyer_pkey PRIMARY KEY (buyer_id),
	CONSTRAINT unique_email_buyer UNIQUE (email)
);