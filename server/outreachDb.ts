import { desc, sql } from "drizzle-orm";
import { analyticsEvents, demoRequests } from "../drizzle/schema";
import { getDb } from "./db";

export type DemoRequestInput = {
  contactName: string;
  schoolName: string;
  role: string;
  phone: string;
  workEmail: string;
  note: string;
  consent: true;
  source: string;
  path: string;
};

export type AnalyticsEventInput = {
  type: "page_view" | "button_click";
  path: string;
  source: string;
  label: string;
};

export async function saveDemoRequest(input: DemoRequestInput): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");

  await db.insert(demoRequests).values({
    ...input,
    note: input.note || null,
  });
}

export async function saveAnalyticsEvent(
  input: AnalyticsEventInput
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");

  await db.insert(analyticsEvents).values(input);
}

const numberOrZero = (value: unknown) => Number(value ?? 0);

type ChannelTotals = {
  source: string;
  pageViews: number;
  buttonClicks: number;
  demoRequests: number;
};

export async function readAdminSummary() {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");

  const [
    eventTypeRows,
    eventChannelRows,
    clickRows,
    demoChannelRows,
    recentRequests,
  ] = await Promise.all([
    db
      .select({ type: analyticsEvents.type, count: sql<number>`count(*)` })
      .from(analyticsEvents)
      .groupBy(analyticsEvents.type),
    db
      .select({
        source: analyticsEvents.source,
        type: analyticsEvents.type,
        count: sql<number>`count(*)`,
      })
      .from(analyticsEvents)
      .groupBy(analyticsEvents.source, analyticsEvents.type),
    db
      .select({ label: analyticsEvents.label, count: sql<number>`count(*)` })
      .from(analyticsEvents)
      .where(sql`${analyticsEvents.type} = 'button_click'`)
      .groupBy(analyticsEvents.label),
    db
      .select({ source: demoRequests.source, count: sql<number>`count(*)` })
      .from(demoRequests)
      .groupBy(demoRequests.source),
    db
      .select({
        id: demoRequests.id,
        contactName: demoRequests.contactName,
        schoolName: demoRequests.schoolName,
        role: demoRequests.role,
        phone: demoRequests.phone,
        workEmail: demoRequests.workEmail,
        note: demoRequests.note,
        source: demoRequests.source,
        createdAt: demoRequests.createdAt,
      })
      .from(demoRequests)
      .orderBy(desc(demoRequests.createdAt), desc(demoRequests.id))
      .limit(50),
  ]);

  let pageViews = 0;
  let buttonClicks = 0;
  for (const row of eventTypeRows) {
    if (row.type === "page_view") pageViews = numberOrZero(row.count);
    if (row.type === "button_click") buttonClicks = numberOrZero(row.count);
  }

  const channelsBySource = new Map<string, ChannelTotals>();
  const getChannel = (source: string) => {
    let channel = channelsBySource.get(source);
    if (!channel) {
      channel = { source, pageViews: 0, buttonClicks: 0, demoRequests: 0 };
      channelsBySource.set(source, channel);
    }
    return channel;
  };

  for (const row of eventChannelRows) {
    const channel = getChannel(row.source);
    if (row.type === "page_view") channel.pageViews = numberOrZero(row.count);
    if (row.type === "button_click")
      channel.buttonClicks = numberOrZero(row.count);
  }
  for (const row of demoChannelRows) {
    getChannel(row.source).demoRequests = numberOrZero(row.count);
  }

  return {
    totals: {
      pageViews,
      buttonClicks,
      demoRequests: demoChannelRows.reduce(
        (sum, row) => sum + numberOrZero(row.count),
        0
      ),
    },
    channels: Array.from(channelsBySource.values()).sort((a, b) =>
      a.source.localeCompare(b.source)
    ),
    clicks: clickRows
      .map(row => ({ label: row.label, count: numberOrZero(row.count) }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)),
    recentRequests,
    emailEnabled: false as const,
  };
}

export async function readAllDemoRequests() {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");

  return db
    .select({
      id: demoRequests.id,
      contactName: demoRequests.contactName,
      schoolName: demoRequests.schoolName,
      role: demoRequests.role,
      phone: demoRequests.phone,
      workEmail: demoRequests.workEmail,
      note: demoRequests.note,
      source: demoRequests.source,
      path: demoRequests.path,
      consent: demoRequests.consent,
      createdAt: demoRequests.createdAt,
    })
    .from(demoRequests)
    .orderBy(desc(demoRequests.createdAt), desc(demoRequests.id));
}
