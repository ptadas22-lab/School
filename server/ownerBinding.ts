import { createHash, timingSafeEqual } from "node:crypto";
import { and, eq, gt, isNull } from "drizzle-orm";
import { ownerBinding } from "../drizzle/schema";
import { getDb } from "./db";
import { ENV } from "./_core/env";

export async function getBoundOwnerOpenId(): Promise<string | null> {
  if (ENV.ownerOpenId) return ENV.ownerOpenId;
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const rows = await db
    .select({ ownerOpenId: ownerBinding.ownerOpenId })
    .from(ownerBinding)
    .where(eq(ownerBinding.id, 1))
    .limit(1);
  return rows[0]?.ownerOpenId || null;
}

export function matchesSetupHash(key: string, hash: string): boolean {
  if (!/^[a-f0-9]{64}$/.test(key) || !/^[a-f0-9]{64}$/.test(hash)) return false;
  return timingSafeEqual(
    createHash("sha256").update(key).digest(),
    Buffer.from(hash, "hex")
  );
}

export async function claimOwner(
  openId: string,
  key: string
): Promise<boolean> {
  if (ENV.ownerOpenId || !openId || openId.startsWith("cron_")) return false;
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const rows = await db
    .select()
    .from(ownerBinding)
    .where(eq(ownerBinding.id, 1))
    .limit(1);
  const setup = rows[0];
  const now = new Date();
  if (
    !setup ||
    setup.ownerOpenId ||
    !setup.setupKeyHash ||
    !setup.setupExpiresAt ||
    setup.setupExpiresAt <= now ||
    !matchesSetupHash(key, setup.setupKeyHash)
  )
    return false;
  const [result] = await db
    .update(ownerBinding)
    .set({
      ownerOpenId: openId,
      claimedAt: now,
      setupKeyHash: null,
      setupExpiresAt: null,
    })
    .where(
      and(
        eq(ownerBinding.id, 1),
        isNull(ownerBinding.ownerOpenId),
        eq(ownerBinding.setupKeyHash, setup.setupKeyHash),
        gt(ownerBinding.setupExpiresAt, now)
      )
    );
  return result.affectedRows === 1;
}
