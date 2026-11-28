// The transaction store: the month's sample transactions from data.js, plus
// any the household adds on the transactions page. Added rows are kept in the
// browser's local storage, so they survive a reload; everything works with
// storage unavailable too (the adds just last for the session).

import { transactions as sampleTransactions } from './data.js';

const STORAGE_KEY = 'household-ledger-added-transactions-v1';

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStored(rows) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  } catch {
    // Storage full or unavailable: the in-memory copy still works.
  }
}

let added = readStored();

export function allTransactions() {
  return [...sampleTransactions, ...added];
}

export function addTransaction(row) {
  const entry = {
    date: row.date,
    description: row.description,
    category: row.category,
    amount: row.amount,
    added: true,
  };
  added = [...added, entry];
  writeStored(added);
  return entry;
}

export function removeAdded(index) {
  added = added.filter((_, i) => i !== index);
  writeStored(added);
}

export function addedCount() {
  return added.length;
}
