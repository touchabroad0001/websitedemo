import fs from "node:fs/promises";
import path from "node:path";
import type { LeadRecord } from "@/types/site";

const DATA_DIR = path.join(process.cwd(), ".data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

let writeQueue: Promise<void> = Promise.resolve();

export async function saveLeadRecord(lead: LeadRecord): Promise<void> {
  const task = writeQueue.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let existing: LeadRecord[] = [];
    try {
      const raw = await fs.readFile(LEADS_FILE, "utf8");
      existing = JSON.parse(raw) as LeadRecord[];
    } catch {
      existing = [];
    }
    existing.unshift(lead);
    await fs.writeFile(LEADS_FILE, JSON.stringify(existing, null, 2), "utf8");
  });

  writeQueue = task.then(
    () => undefined,
    () => undefined
  );
  await task;
}
