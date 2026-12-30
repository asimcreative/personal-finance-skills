---
name: savings-goal-planner
description: Turns a wish such as a holiday, wedding, house deposit, car, laptop or school fees into a savings goal with a cost, a date and a monthly amount, ranks competing goals, and sets up sinking funds for known yearly costs. Use when someone asks "how much should I save each month", "how long will it take to save", "help me save for a house deposit", "saving for a wedding", "what are sinking funds" or juggles several savings goals at once.
license: MIT
---

# Savings Goal Planner: Monthly Amount, Timeline and Sinking Funds

A goal becomes reachable when it has three numbers: how much, by when, and how much each month. This skill gets those numbers, checks them against the budget, and decides what happens when several goals compete for the same money. The agent plans; the person moves the money.

## Pin down each goal

For every goal, collect:

- **What it is**, in the person's words. "Visit my parents in December" motivates more than "travel fund".
- **Cost.** Ask for a real quote or price research, not a guess. For big goals, add a margin for price changes and extras the person can choose, such as 10%.
- **Date.** A fixed date (a wedding, school term) or a flexible one (a new laptop "sometime next year").
- **Already saved** toward it.
- **Must-have or nice-to-have.** This decides the order later.

## The core sum

```text
monthly amount = (cost - already saved) / months until the date
```

Hypothetical example: a trip costing 3,000 in 15 months, with 600 already saved. (3,000 - 600) / 15 = 160 a month.

If the monthly amount does not fit the budget, there are only three levers. Lay them out and let the person pick:

1. Move the date later. At 120 a month, the same trip needs 20 months.
2. Lower the cost. A shorter trip, off-season dates, a cheaper option.
3. Find the money elsewhere in the budget, by naming which line shrinks.

Interest earned on savings helps a little on long goals. For goals under a year or two, plan without it and treat any interest as a bonus, since rates change.

## Sinking funds for known costs

Some "goals" are just bills that come once a year. Treat them as sinking funds so they stop feeling like emergencies.

```text
Cost                    Yearly   Monthly set-aside
Car insurance              720          60
Vehicle service            360          30
School supplies            300          25
Festival and gifts         600          50
Annual subscriptions       180          15
Total                    2,160         180
```

Ask the person to scan last year's statements and calendar for every cost like this. Forgotten ones are the usual reason a budget breaks.

## When goals compete

Rank goals before splitting money. A suggested order, which the person can change:

1. Starter emergency fund, if there is none. See emergency-fund-planner.
2. Sinking funds for known bills.
3. Goals with a fixed date and a real consequence if missed: school fees, a deposit for a lease, a required trip.
4. High-interest debt beyond minimums. See debt-payoff-planner.
5. Flexible-date wants.

Then choose how to split: fund one goal at a time in order, or split a fixed monthly amount by percentage. One at a time reaches the first goal sooner. Splitting keeps progress on everything but finishes each one later. Show both timelines.

## Where the money sits

- Short goals (under a year or two): a savings account the person can reach, separate from the spending account. Some banks let one account hold several named "pots"; any equivalent works.
- Longer goals such as a home deposit some years away: the right place depends on the timeline, the country's account types, tax rules and the person's comfort with ups and downs in value. Explain the trade-off between safety and growth in general terms and suggest a licensed adviser for the specific choice. Do not recommend products.
- Money for a fixed date should not be in anything that can fall in value right before that date.

## Keep the plan honest

- Recheck the cost a few months before the date. Prices move.
- If the person dips into a goal, recalculate the monthly amount instead of pretending it did not happen.
- Celebrate finished goals. Then send that monthly amount to the next one instead of letting it drift into spending.

## What to hand back

A goal table with name, cost, date, saved so far, monthly amount and order. A short note of any decision still open, such as whether to delay a goal. Remind the person that they set up any transfers themselves; the agent does not move money.
