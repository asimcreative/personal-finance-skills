#!/usr/bin/env node
// Month-by-month debt payoff schedule for the avalanche or snowball order.
// Usage: node payoff.mjs debts.json 400 avalanche
// debts.json: [{ "name": "Card A", "balance": 2400, "apr": 24, "minimum": 60 }, ...]
// Interest is estimated as balance x APR / 12 each month. Lenders that charge daily
// interest, fees or promotional rates will differ, so treat the output as a plan, not a statement.
import { readFileSync } from 'node:fs';

const [file, budgetArg, order = 'avalanche'] = process.argv.slice(2);
if (!file || !budgetArg) {
  console.error('Usage: node payoff.mjs debts.json <monthly budget> [avalanche|snowball]');
  process.exit(1);
}
const budget = Number(budgetArg);
const debts = JSON.parse(readFileSync(file, 'utf8')).map((d) => ({ ...d, paid: 0, interest: 0, doneMonth: null }));
const minimums = debts.reduce((sum, d) => sum + d.minimum, 0);
if (budget < minimums) {
  console.error(`The budget ${budget} is below the total of the minimum payments ${minimums}.`);
  process.exit(1);
}
const rank = order === 'snowball'
  ? (a, b) => a.balance - b.balance || b.apr - a.apr
  : (a, b) => b.apr - a.apr || a.balance - b.balance;
const round = (n) => Math.round(n * 100) / 100;

let month = 0;
while (debts.some((d) => d.balance > 0.005) && month < 600) {
  month++;
  for (const d of debts) {
    if (d.balance <= 0.005) continue;
    const charge = round((d.balance * d.apr) / 100 / 12);
    d.balance = round(d.balance + charge);
    d.interest = round(d.interest + charge);
  }
  let left = budget;
  for (const d of debts) {
    if (d.balance <= 0.005) continue;
    const pay = Math.min(d.minimum, d.balance, left);
    d.balance = round(d.balance - pay);
    d.paid = round(d.paid + pay);
    left = round(left - pay);
  }
  for (const d of [...debts].filter((x) => x.balance > 0.005).sort(rank)) {
    if (left <= 0) break;
    const pay = Math.min(d.balance, left);
    d.balance = round(d.balance - pay);
    d.paid = round(d.paid + pay);
    left = round(left - pay);
  }
  for (const d of debts) if (d.balance <= 0.005 && d.doneMonth === null) d.doneMonth = month;
}

console.log(`Order: ${order}, budget ${budget} a month`);
for (const d of debts) console.log(`${d.name}: paid off in month ${d.doneMonth ?? 'not within 50 years'}, interest ${d.interest.toFixed(2)}`);
const total = debts.reduce((sum, d) => sum + d.interest, 0);
console.log(`Debt free in month ${month}. Total interest ${total.toFixed(2)}.`);
