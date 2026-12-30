---
name: cash-flow-calendar
description: Maps every payday and bill due date day by day, finds the days the account would go below zero even when the monthly budget balances, and fixes the timing with a one-month buffer, bill-to-paycheck matching or moved due dates. Use when someone says "I run out of money before payday", "bills come out before I get paid", "I keep getting overdraft fees", "paid biweekly but rent is monthly", "which paycheck pays which bill" or "late fees even though I can afford my bills".
license: MIT
---

# Cash Flow Calendar: Match Bills to Paydays and Stop Overdraft Fees

A budget can balance over the month and still fail on the 3rd, because rent leaves before the salary arrives. Timing problems cause overdraft fees, late fees and bounced payments that look like overspending but are not. This skill lays the month out day by day, finds the low points and fixes them.

## Gather the dates

- Every income: amount, date, and how often (weekly, every two weeks, twice a month, monthly). Note what happens when a pay date falls on a weekend or public holiday; employers and banks differ.
- Every bill and fixed payment: amount and the date it leaves the account. Use the date money actually leaves, from past statements, not the due date printed on the bill, since these can differ by a few days.
- Card payment due dates and minimum amounts.
- Weekly variable spending: groceries, fuel, fares. Spread it across the weeks.
- Today's balance in the account that pays the bills.

## Draw the month

Sort every event by day and keep a running balance. Hypothetical example, salary 2,800 on the 28th, starting balance 300 on the 1st:

```text
Day   Event                     Amount   Running balance
1     Start                                    300
1     Rent                      -1,100        -800   <- below zero
3     Phone                        -40        -840
5     Card minimum                 -60        -900
7     Groceries and fuel (week)   -180      -1,080
10    Electricity                 -90       -1,170
14    Groceries and fuel (week)   -180      -1,350
15    Insurance                   -90       -1,440
21    Groceries and fuel (week)   -180      -1,620
28    Salary                    +2,800       1,180
28    Groceries and fuel (week)   -180       1,000
```

The month spends 2,100 against income of 2,800, so on paper it has 700 spare. But in practice the account sits below zero for four weeks, because the salary comes at month end and rent goes out on the 1st. Each time a payment lands on an overdraft, the bank may charge fees. On the 1st of the next month, the balance of 1,000 meets the rent of 1,100 again.

## Fixes, from least to most effort

1. **Build a one-month buffer.** The lasting fix is to keep one month of bills sitting in the account, so each month's pay covers next month. Every spare amount goes into the buffer until it is reached. In the example, this means reaching about 2,100 before the 1st.
2. **Move due dates.** Many billers allow a payment date change on request. Ask to move bills to a few days after payday. Draft the request for the person; they send it.
3. **Match bills to paychecks.** For weekly or twice-monthly pay, assign each bill to a specific paycheck: "the first pay of the month covers rent; the second covers utilities and the card".
4. **Split the account.** One account for bills, funded by a fixed transfer on payday; another for daily spending. Bills never compete with groceries.
5. **Short-term, if already in trouble.** Ask the bank about fees and whether an arranged overdraft or a fee waiver is available, and compare its true cost. Avoid payday loans and other very high cost borrowing to cover timing gaps; they usually make the next month worse.

## Weekly and two-weekly pay

- Pay every two weeks means 26 payments in most years (27 in some, depending on where the first payday falls), so two or three months of the year have three paydays. Pay weekly means 52 or 53 payments, and four or five months have five paydays. Count them from the real pay dates for the coming year. Do not budget the extra paycheck into normal months. Plan it in advance for the buffer, a sinking fund or a goal.
- For weekly pay, convert monthly bills to a weekly set-aside: monthly amount x 12 / 52.

## Check the calendar

- Does the running balance stay above zero, with a margin, on every day?
- Is every bill from the last three statements on the calendar?
- Is weekly spending spread across the month, not lumped at the start or end?
- Are there months with an extra paycheck or an annual bill, and are they planned?

## Hand it over

Give the person the calendar as a table, the low point and its date, and two or three fixes in order. If a due date change is chosen, draft the message for each biller and wait for the person to send it. The agent does not contact billers or change payment dates itself.
