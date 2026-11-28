CREATE TABLE `owner_binding` (
	`id` int NOT NULL,
	`ownerOpenId` varchar(64),
	`setupKeyHash` varchar(64),
	`setupExpiresAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`claimedAt` timestamp,
	CONSTRAINT `owner_binding_id` PRIMARY KEY(`id`)
);
