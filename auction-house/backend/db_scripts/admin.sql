create table auction_house.admin (
	admin_id int4 not null,
	name varchar(20) null,
	email varchar(20) not null,
	constraint admin_pkey primary key (admin_id),
	constraint unique_email_admin unique (email)
);

CREATE SEQUENCE admin_id_seq 
ALTER TABLE auction_house.admin ALTER COLUMN admin_id SET DEFAULT nextval('admin_id_seq');

