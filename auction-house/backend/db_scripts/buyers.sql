create table auction_house.buyers (
	buyer_id int4 not null,
	name varchar(20) null,
	email varchar(20) not null,
	password varchar not null,
	account_status varchar(20) null,
	funds int4 null,
	CONSTRAINT buyer_pkey PRIMARY KEY (buyer_id),
	CONSTRAINT unique_email_buyer UNIQUE (email)
);

CREATE SEQUENCE buyer_id_seq; 
ALTER TABLE auction_house.buyer ALTER COLUMN buyer_id SET DEFAULT nextval('buyer_id_seq');

