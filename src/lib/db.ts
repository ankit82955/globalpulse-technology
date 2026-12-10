import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export interface StoredInquiry {
  referenceId: string;
  name: string;
  email: string;
  company: string;
  projectType: string;
  budgetRange: string;
  description: string;
  ipHash: string;
  createdAt: string;
}

function getDbPath(): string {
  const localDir = path.join(process.cwd(), "data");
  try {
    fs.mkdirSync(localDir, { recursive: true });
    fs.accessSync(localDir, fs.constants.W_OK);
    return path.join(localDir, "inquiries.db");
  } catch {
    return path.join("/tmp", "globalpulse-inquiries.db");
  }
}

export function saveInquiry(inquiry: StoredInquiry): void {
  const dbPath = getDbPath();
  const db = new DatabaseSync(dbPath);
  try {
    db.exec(`
      CREATE TABLE IF NOT EXISTS inquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        reference_id TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        company TEXT NOT NULL DEFAULT '',
        project_type TEXT NOT NULL,
        budget_range TEXT NOT NULL,
        description TEXT NOT NULL,
        ip_hash TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `);

    const stmt = db.prepare(`
      INSERT INTO inquiries (
        reference_id, name, email, company, project_type, budget_range, description, ip_hash, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      inquiry.referenceId,
      inquiry.name,
      inquiry.email,
      inquiry.company,
      inquiry.projectType,
      inquiry.budgetRange,
      inquiry.description,
      inquiry.ipHash,
      inquiry.createdAt
    );
  } finally {
    db.close();
  }
}
