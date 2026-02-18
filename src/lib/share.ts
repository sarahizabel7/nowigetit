import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { nanoid } from "nanoid";
import type { SharePayload } from "./types";

const SHARE_DIR = path.join("/tmp", "nowigettit-shares");

function filePath(slug: string): string {
  return path.join(SHARE_DIR, `${slug}.json`);
}

export async function saveShare(
  payload: Omit<SharePayload, "slug" | "createdAt">,
): Promise<string> {
  const slug = nanoid(8);
  const data: SharePayload = {
    ...payload,
    slug,
    createdAt: new Date().toISOString(),
  };

  await mkdir(SHARE_DIR, { recursive: true });
  await writeFile(filePath(slug), JSON.stringify(data), "utf-8");

  return slug;
}

export async function getShare(slug: string): Promise<SharePayload | null> {
  try {
    const raw = await readFile(filePath(slug), "utf-8");
    return JSON.parse(raw) as SharePayload;
  } catch {
    return null;
  }
}
