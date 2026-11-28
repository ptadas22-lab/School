import {
  boolean,
  index,
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/** Adult-initiated school demo enquiries. No child data or requester IP is stored. */
export const demoRequests = mysqlTable(
  "demo_requests",
  {
    id: int("id").autoincrement().primaryKey(),
    contactName: varchar("contactName", { length: 120 }).notNull(),
    schoolName: varchar("schoolName", { length: 200 }).notNull(),
    role: varchar("role", { length: 120 }).notNull(),
    phone: varchar("phone", { length: 30 }).notNull(),
    workEmail: varchar("workEmail", { length: 254 }).notNull(),
    note: text("note"),
    source: varchar("source", { length: 80 }).notNull().default("direct"),
    path: varchar("path", { length: 32 }).notNull(),
    consent: boolean("consent").notNull().default(true),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  table => [
    index("demo_requests_createdAt_idx").on(table.createdAt),
    index("demo_requests_source_idx").on(table.source),
  ]
);

/** Restricted first-party adult outreach analytics; deliberately excludes IPs and free-form URLs. */
export const analyticsEvents = mysqlTable(
  "analytics_events",
  {
    id: int("id").autoincrement().primaryKey(),
    type: mysqlEnum("type", ["page_view", "button_click"]).notNull(),
    path: varchar("path", { length: 32 }).notNull(),
    source: varchar("source", { length: 80 }).notNull().default("direct"),
    label: varchar("label", { length: 120 }).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  table => [
    index("analytics_events_type_source_idx").on(table.type, table.source),
    index("analytics_events_createdAt_idx").on(table.createdAt),
  ]
);

export type DemoRequest = typeof demoRequests.$inferSelect;
export type InsertDemoRequest = typeof demoRequests.$inferInsert;
export type AnalyticsEvent = typeof analyticsEvents.$inferSelect;
export type InsertAnalyticsEvent = typeof analyticsEvents.$inferInsert;

/** Singleton owner binding. Only a hash of the one-time setup key is stored. */
export const ownerBinding = mysqlTable("owner_binding", {
  id: int("id").primaryKey(),
  ownerOpenId: varchar("ownerOpenId", { length: 64 }),
  setupKeyHash: varchar("setupKeyHash", { length: 64 }),
  setupExpiresAt: timestamp("setupExpiresAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  claimedAt: timestamp("claimedAt"),
});
