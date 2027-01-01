# Personal Finance Skills: 15 agent skills for personal finance at home: a monthly budget, a debt payoff plan, an emergency fund, savings goals and net worth

**Personal Finance Skills is a free, open-source collection of 15 agent skills for budgeting and personal finance: a monthly budget that balances, a debt payoff plan (snowball or avalanche), an emergency fund, savings goals, net worth and the money conversations families find hard. Each skill is a SKILL.md file that tells an AI agent what to ask first, how to work through the numbers, which traps to point out and when to send the person to a licensed adviser. They use the open Agent Skills format, so they work in Claude Code, Codex, Cursor and other agents.**

[![CI](https://github.com/asimcreative/personal-finance-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/personal-finance-skills/actions/workflows/ci.yml) [![Skills: 15](https://img.shields.io/badge/skills-15-0c6b4e.svg)](#all-15-skills) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**[Browse and search the skills on the website](https://asimcreative.github.io/personal-finance-skills/)**

If these skills save you time, a ⭐ star on GitHub helps other people find them.

> **Note:** These skills are for education and planning. They are not financial, tax or legal advice. Rules, rates and benefits differ by country and change over time, so confirm important decisions with a licensed professional or an official source where you live.

## Install

Choose skills from a list, for any supported agent (needs Node.js 22 or newer):

```bash
npx skills add asimcreative/personal-finance-skills
```

Install one skill by name:

```bash
npx skills add asimcreative/personal-finance-skills --skill monthly-budget-builder
```

In Claude Code, add the marketplace once, then install the plugin:

```text
/plugin marketplace add asimcreative/personal-finance-skills
/plugin install personal-finance-skills@personal-finance-skills
```

To install by hand, copy a folder from `skills/` into your agent's skills folder, for example `.claude/skills/`.

## All 15 skills

| Skill | What it does |
| --- | --- |
| [big-purchase-check](skills/big-purchase-check/SKILL.md) | Works out whether a big purchase such as a car, motorbike, appliance, phone or furniture fits the budget, by adding the full cost of owning it and comparing cash, saving up, store instalments, buy now pay later and a loan on the total paid, not just the monthly payment. |
| [cash-flow-calendar](skills/cash-flow-calendar/SKILL.md) | Maps every payday and bill due date day by day, finds the days the account would go below zero even when the monthly budget balances, and fixes the timing with a one-month buffer, bill-to-paycheck matching or moved due dates. |
| [couples-money-talk](skills/couples-money-talk/SKILL.md) | Prepares a calm money conversation between partners or spouses, from sharing full numbers and debts to choosing joint, separate or hybrid bank accounts, splitting shared bills equally or by income, and writing down a money agreement. |
| [debt-payoff-planner](skills/debt-payoff-planner/SKILL.md) | Lists every debt with balance, APR and minimum payment, compares the debt avalanche (highest rate first) and debt snowball (smallest balance first), and builds a month-by-month payoff schedule with a debt-free date and total interest using a small script. |
| [emergency-fund-planner](skills/emergency-fund-planner/SKILL.md) | Sizes an emergency fund from essential monthly costs and how secure the household income is, sets a starter target and a full target, builds a monthly saving schedule, and covers where to keep the money and what counts as an emergency. |
| [financial-setback-plan](skills/financial-setback-plan/SKILL.md) | Builds a calm, ordered plan after a sudden income loss or a large unexpected cost, such as job loss, illness, a business closing or a family emergency, with a 30-day survival budget, which bills to pay first, hardship scripts for lenders and landlords, support to check, and scams to avoid. |
| [irregular-income-budget](skills/irregular-income-budget/SKILL.md) | Sets up a budget for income that changes every month, for freelancers, gig workers, commission sales, farmers and seasonal or self-employed workers, using a low-month baseline, a holding account that pays a steady salary, a tax set-aside and written rules for good and bad months. |
| [kids-money-lessons](skills/kids-money-lessons/SKILL.md) | Plans age-by-age money lessons for children and teenagers at home, with pocket money or allowance rules, spend-save-give jars, saving for a goal, a first bank account, earning, scam awareness and honest family talks about cost. |
| [lending-to-family](skills/lending-to-family/SKILL.md) | Helps someone decide whether to lend money, give it, or say no to a relative or friend, sets an amount they can afford to lose, writes a simple family loan agreement, and drafts kind words for saying no or asking to be repaid. |
| [monthly-budget-builder](skills/monthly-budget-builder/SKILL.md) | Builds a monthly household budget from real take-home pay and real statements, with fixed bills, day-to-day spending, sinking funds for irregular costs, savings and debt payments, balanced to zero, and explains the zero-based, 50/30/20, pay-yourself-first and envelope methods. |
| [net-worth-statement](skills/net-worth-statement/SKILL.md) | Calculates household net worth by listing assets and debts on one date, valuing the home, car and investments cautiously, separating cash you can reach from money locked in a home or retirement account, and setting up a quarterly net worth tracker. |
| [recurring-bills-audit](skills/recurring-bills-audit/SKILL.md) | Finds every recurring charge in a year of statements, including subscriptions, memberships, insurance, phone, internet and annual renewals, marks each one keep, downgrade, renegotiate or cancel, and drafts call scripts and cancellation messages for the person to send. |
| [savings-goal-planner](skills/savings-goal-planner/SKILL.md) | Turns a wish such as a holiday, wedding, house deposit, car, laptop or school fees into a savings goal with a cost, a date and a monthly amount, ranks competing goals, and sets up sinking funds for known yearly costs. |
| [spending-review](skills/spending-review/SKILL.md) | Reviews two or three months of bank and card statements, sorts every transaction into a few clear categories, separates one-off costs from habits, finds fees and creep, and picks the few changes that free the most money, without shame. |
| [windfall-plan](skills/windfall-plan/SKILL.md) | Plans what to do with a lump sum such as a bonus, tax refund, inheritance, gift, insurance payout, sale proceeds or back pay, starting with a pause, then tax owed, then the emergency fund, costly debt, goals and a share to enjoy, written down before any money moves. |

## Good skills to try first

| Your problem | Skill |
| --- | --- |
| I run out of money every month and want a budget I can stick to | [monthly-budget-builder](skills/monthly-budget-builder/SKILL.md) |
| I have three credit cards and a loan and do not know which to pay off first | [debt-payoff-planner](skills/debt-payoff-planner/SKILL.md) |
| How much should I have in an emergency fund, and where do I keep it? | [emergency-fund-planner](skills/emergency-fund-planner/SKILL.md) |
| Bills come out before payday and I keep paying overdraft fees | [cash-flow-calendar](skills/cash-flow-calendar/SKILL.md) |
| Where is all my money going? I want to go through my bank statements | [spending-review](skills/spending-review/SKILL.md) |
| I just lost my job and cannot pay all my bills this month | [financial-setback-plan](skills/financial-setback-plan/SKILL.md) |

## Who it is for

For individuals, couples and families who want help making a budget that holds, getting out of debt, saving for real goals or getting through a bad month, and for coaches, counsellors and developers who want an agent that handles household money questions carefully. The skills work with the person's own numbers, show the arithmetic, use hypothetical examples only, and leave every payment, transfer and message in the person's hands.

## How a skill works

1. The agent sees only the name and description of each installed skill.
2. When your request matches a description, the agent loads the full instructions.
3. The agent follows the steps, checks the result, and tells you what it did and what it could not check.

You can also name a skill yourself: "Use the monthly-budget-builder skill."

## What is in each skill

- **A clear trigger:** the situations and the words people use when they need it.
- **The order of work:** what to find out first and what to do next.
- **Known traps:** the mistakes that cause real problems.
- **Proof:** how to check that the result is right.
- **Limits:** what needs your decision or approval, and what the agent must not guess.

## Quality checks

`npm test` runs on every change. It checks the format of every skill, every relative link, the syntax of code samples, filler wording and promises that cannot be kept, and how much text any two skills share. It cannot prove that advice fits your situation, so review what your agent does.

## FAQ

### How much should I keep in an emergency fund?

A common rule of thumb is three to six months of essential costs, such as housing, food, utilities, transport and minimum debt payments. Lean toward the higher end with one income, variable pay or dependants, and start with a smaller starter fund if you have nothing saved yet.

### Is the debt snowball or the debt avalanche better?

The avalanche, which pays the highest interest rate first, usually costs the least interest. The snowball, which pays the smallest balance first, gives earlier wins that help many people keep going. The better method is the one you will stick with, and the debt-payoff-planner skill shows the cost difference for your own debts.

### What is the 50/30/20 budget rule?

It splits take-home pay into about 50% for needs, 30% for wants and 20% for savings and extra debt payments. It is a rough starting point, not a standard: where housing is expensive, needs alone can take more than half, and the split should follow your real numbers.

### What is a sinking fund?

A sinking fund is money set aside each month for a cost you know is coming but that does not arrive monthly, such as yearly insurance, car servicing or school supplies. Divide the yearly cost by 12 and save that amount each month, so the bill is not a surprise.

### How do I budget when my income changes every month?

Put all income into a holding account, pay yourself the same amount each month based on a low month rather than the average, and let good months refill the buffer. Set aside tax from every payment if it is not taken out for you.

### Should I save or pay off debt first?

Many people build a small starter emergency fund first, then put extra money toward high-interest debt, then return to the full emergency fund. Without any savings, the next surprise often goes straight back on a card.

### What are agent skills?

An agent skill is a folder with a SKILL.md file: a short description that says when it applies, and instructions for doing one kind of task well. The agent reads the full instructions only when your request matches the description.

### Which tools can use these skills?

Any agent that supports the open Agent Skills format, including Claude Code, Codex, Cursor and GitHub Copilot. The files are plain Markdown, so you can also paste one into any chat assistant.

### Are these skills free for commercial work?

Yes. The MIT license covers personal, client and commercial use.

### Can I suggest or fix a skill?

Yes. Open an issue or a pull request at https://github.com/asimcreative/personal-finance-skills. Corrections with a source are the most welcome.

## See also

- [web-dev-skills](https://github.com/asimcreative/web-dev-skills): 410 agent skills for web developers
- [More open-source projects by the author](https://github.com/asimcreative)

If a skill saved you time, a star helps other people find it.

## License and author

[MIT](LICENSE). Made by [Muhammad Asim Saleem](https://www.asimsaleem.dev), a full-stack developer from Karachi, Pakistan.
