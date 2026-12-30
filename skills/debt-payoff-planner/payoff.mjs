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
if (order !== 'avalanche' && order !== 'snowball') {
  console.error(`Unknown order "${order}". Use avalanche or snowball.`);
  process.exit(1);
}
const budget = Number(budgetArg);
if (!Number.isFinite(budget) || budget <= 0) {
  console.error(`The monthly budget must be a positive number, not "${budgetArg}".`);
  process.exit(1);
}
const debts = JSON.parse(readFileSync(file, 'utf8')).map((d) => ({ ...d, paid: 0, interest: 0, doneMonth: null }));
for (const d of debts) {
  for (const key of ['balance', 'apr', 'minimum']) {
    if (!Number.isFinite(d[key]) || d[key] < 0) {
      console.error(`${d.name ?? 'A debt'} needs a number for ${key} (0 or more).`);
      process.exit(1);
    }
  }
}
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
for (const d of debts) console.log(`${d.name}: ${d.doneMonth === null ? 'not paid off within 50 years' : `paid off in month ${d.doneMonth}`}, interest ${d.interest.toFixed(2)}`);
const total = debts.reduce((sum, d) => sum + d.interest, 0);
if (debts.some((d) => d.balance > 0.005)) {
  console.log(`Not debt free within 50 years. Interest so far ${total.toFixed(2)}. Check any debt whose minimum is below its monthly interest.`);
} else {
  console.log(`Debt free in month ${month}. Total interest ${total.toFixed(2)}.`);
}
