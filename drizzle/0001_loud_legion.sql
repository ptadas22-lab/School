CREATE TABLE `analytics_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`type` enum('page_view','button_click') NOT NULL,
	`path` varchar(32) NOT NULL,
	`source` varchar(80) NOT NULL DEFAULT 'direct',
	`label` varchar(120) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `analytics_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `demo_requests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`contactName` varchar(120) NOT NULL,
	`schoolName` varchar(200) NOT NULL,
	`role` varchar(120) NOT NULL,
	`phone` varchar(30) NOT NULL,
	`workEmail` varchar(254) NOT NULL,
	`note` text,
	`source` varchar(80) NOT NULL DEFAULT 'direct',
	`path` varchar(32) NOT NULL,
	`consent` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `demo_requests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `analytics_events_type_source_idx` ON `analytics_events` (`type`,`source`);--> statement-breakpoint
CREATE INDEX `analytics_events_createdAt_idx` ON `analytics_events` (`createdAt`);--> statement-breakpoint
CREATE INDEX `demo_requests_createdAt_idx` ON `demo_requests` (`createdAt`);--> statement-breakpoint
CREATE INDEX `demo_requests_source_idx` ON `demo_requests` (`source`);