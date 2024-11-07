CREATE TABLE auction_house."admin" (
	admin_id int4 DEFAULT nextval('auction_house.admin_id_seq1'::regclass) NOT NULL,
	"name" varchar(200) NULL,
	email varchar(200) NOT NULL,
	CONSTRAINT admin_pkey PRIMARY KEY (admin_id),
	CONSTRAINT unique_email_admin UNIQUE (email)
);