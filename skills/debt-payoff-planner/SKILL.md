---
name: debt-payoff-planner
description: Lists every debt with balance, APR and minimum payment, compares the debt avalanche (highest rate first) and debt snowball (smallest balance first), and builds a month-by-month payoff schedule with a debt-free date and total interest using a small script. Use when someone asks "how do I pay off my debt", "debt snowball vs avalanche", "which credit card should I pay off first", "when will I be debt free", "debt payoff calculator" or "I only ever pay the minimum".
license: MIT
---

# Debt Payoff Planner: Snowball vs Avalanche Calculator

Paying off several debts is a sequencing problem: pay every minimum, then send all the extra money to one target debt at a time, and roll each finished payment into the next. This skill picks the order with the person, shows the cost of each choice, and writes a schedule they can follow. It does not make payments or contact lenders.

## Build the debt list first

Ask the person to read each figure from their latest statement or lender app, not from memory.

```text
Name     Balance   Rate (APR)   Minimum   Due day   Type and notes
Card A     2,400       24%          60       5th    revolving
Card B       900       18%          25      12th    revolving
Car loan   5,000        9%         150      20th    fixed term, secured on the car
```

Also ask about:

- Promotional rates and when they end. A 0% period that ends in four months changes the order.
- Fees: annual fees, late fees, early repayment charges on loans.
- Secured debts (car, home, gold) and any debt in arrears or with collectors. These are about consequences, not only interest, and may need to come first. See financial-setback-plan.
- Informal debts to family or friends, and whether they carry an expectation of timing.
- The total amount the person can pay toward all debts each month. That number must come from their budget, not from hope.

## Choosing the order

**Avalanche:** extra money goes to the highest interest rate first. With fixed minimums and no fees it costs the least interest, though the gap is often small when the rates are close together.

**Snowball:** extra money goes to the smallest balance first. It costs more interest but gives an early win, which helps many people keep going.

Neither is wrong. Show both and let the person choose. A plan they stick with beats a cheaper plan they abandon.

Hybrid choices are fine too: clear one tiny balance first for the win, then switch to avalanche.

## Run the numbers

Use [payoff.mjs](payoff.mjs). Save the debt list as JSON and run it with the monthly budget and the order:

```bash
node payoff.mjs debts.json 400 avalanche
node payoff.mjs debts.json 400 snowball
```

The script charges interest as balance times APR divided by 12 each month, pays every minimum, then sends the rest to the target. Real lenders may charge daily interest, add fees, or apply payments in their own order, so the result is a plan, not a statement.

The script uses one rate per debt. For a 0% or promotional period, run it with the rate that applies after the promotion, then compare the payoff month with the promotion end date: any balance left at that date starts costing the full rate. If the promotion has a deferred-interest clause, clearing it before the end date usually comes first.

The script keeps each minimum fixed at today's amount. Card minimums are often a percentage of the balance, so the lender's required minimum shrinks as the balance falls. Tell the person to keep paying the planned amount anyway: following the shrinking minimum is how card debt lasts for many years. If a debt's minimum is less than its monthly interest, the balance grows; the script reports it as not paid off within 50 years, and that debt needs attention first. Quick check by hand: balance x APR / 12. A card of 2,400 at 24% costs about 48 a month in interest, so a minimum of 60 repays only about 12 of the balance in the first month.

Before running it, check the total budget is at least the sum of all minimums. The script refuses a budget below that, because the plan would already be missing payments, and it refuses an order other than avalanche or snowball. Check the debt file before you trust the output: APR as a percentage (24, not 0.24), balances from this month's statement, and no debt listed twice.

For the hypothetical debts above with 400 a month:

```text
Avalanche: Card A paid off month 13, Card B month 16, car loan month 24.
           Total interest about 1,089.
Snowball:  Card B paid off month 5, Card A month 16, car loan month 24.
           Total interest about 1,144.
```

Explain it plainly: both finish in about two years. Avalanche saves about 55 in this example. Snowball clears the first debt eight months sooner. With only the minimums (235 a month, rolling each finished payment forward), it takes about 48 months and about 2,975 in interest. That comparison is usually the most motivating line in the whole plan.

## Things that quietly break a payoff plan

- **New borrowing on the cards being paid down.** Ask whether the person wants to remove saved card details from shopping apps or keep the card at home. Their choice.
- **No emergency fund.** The first surprise lands back on a card. A small starter fund usually comes first. See emergency-fund-planner.
- **Paying extra without telling the lender how to apply it.** On some loans, extra payments reduce future instalments instead of the balance, or cut interest only if marked as principal. Ask the person to check with the lender.
- **Consolidation and balance transfers.** They can lower the rate, but check transfer fees, the rate after the promotion, the new term length and whether the old cards will be used again. A longer term can cost more in total even at a lower rate.
- **Debt relief offers that charge upfront fees or tell people to stop paying.** Tell the person to check any company with their country's regulator and to look for free, non-profit debt advice first.

## Hand over the plan

Give the person:

1. The debt list, in the chosen order.
2. The monthly payment for each debt this month.
3. The expected payoff month for each debt and the debt-free month.
4. What to do when a debt is cleared: add its full payment to the next target.
5. A check-in date each month to update balances from real statements and rerun the script.

Interest rates, credit rules and debt laws differ by country. For anything beyond ordering payments, such as negotiating with a lender, insolvency options or legal letters, suggest a licensed or non-profit debt adviser where they live. The agent never makes payments or contacts lenders for the person.
