import { JournalEntry } from "./types";

export function getJournalEntries(): JournalEntry[] {
  if (typeof window === "undefined") return [];

  return JSON.parse(
    localStorage.getItem("journalEntries") || "[]"
  );
}

export function saveJournalEntries(
  entries: JournalEntry[]
) {
  localStorage.setItem(
    "journalEntries",
    JSON.stringify(entries)
  );
}