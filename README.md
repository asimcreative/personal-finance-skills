# Personal Finance Skills: 15 agent skills for household budgets, emergency funds, debt payoff plans, savings goals and money conversations at home

**Personal Finance Skills is a free, open-source collection of 15 agent skills for running a household's money: budgets, emergency funds, debt payoff plans, savings goals and the money conversations families find hard. Each skill is a SKILL.md file that tells an AI agent what to ask first, how to work through the numbers, which traps to point out and when to send the person to a licensed adviser. They use the open Agent Skills format, so they work in Claude Code, Codex, Cursor and other agents.**

[![CI](https://github.com/asimcreative/personal-finance-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/personal-finance-skills/actions/workflows/ci.yml) [![Skills: 15](https://img.shields.io/badge/skills-15-0c6b4e.svg)](#all-15-skills) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**[Browse and search the skills on the website](https://asimcreative.github.io/personal-finance-skills/)**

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
| [big-purchase-check](skills/big-purchase-check/SKILL.md) | Checks whether a large household purchase such as a car, motorbike, appliance, phone, furniture or electronics fits the budget, by working out the full cost of owning it, comparing paying cash, saving up, an instalment plan or a loan, and spelling out the total paid and the monthly squeeze. |
| [cash-flow-calendar](skills/cash-flow-calendar/SKILL.md) | Maps every pay date and bill due date across the month, finds the days when the account would dip below zero even though the monthly budget balances, and fixes the timing with a payday split, a one-month buffer or requests to move due dates. |
| [couples-money-talk](skills/couples-money-talk/SKILL.md) | Prepares and guides a calm money conversation between partners or spouses, from sharing full numbers and money history to choosing joint, separate or hybrid accounts, splitting shared costs fairly by income, and agreeing spending limits that need a check-in. |
| [debt-payoff-planner](skills/debt-payoff-planner/SKILL.md) | Lists every debt with balance, rate and minimum payment, compares the avalanche (highest rate first) and snowball (smallest balance first) orders, and builds a month-by-month payoff schedule with a debt-free date and total interest, using a small script. |
| [emergency-fund-planner](skills/emergency-fund-planner/SKILL.md) | Sizes an emergency fund from a household's essential monthly costs and income risk, picks a starter target and a full target, sets a monthly build schedule, and lays out where to keep the money and what counts as an emergency. |
| [financial-setback-plan](skills/financial-setback-plan/SKILL.md) | Makes a calm, ordered plan after a sudden loss of income or a large unexpected cost, such as job loss, illness, a business closing or a family emergency, covering a 30-day survival budget, which bills to protect first, how to talk to lenders and landlords early, support to check, and scams to avoid. |
| [irregular-income-budget](skills/irregular-income-budget/SKILL.md) | Plans household money when income changes month to month, as for freelancers, gig workers, commission sales, farmers and seasonal or self-employed workers, using a baseline month, a holding account that pays a steady "salary", a tax set-aside and a priority list for good and bad months. |
| [kids-money-lessons](skills/kids-money-lessons/SKILL.md) | Plans age-appropriate money lessons for children and teenagers at home, including pocket money or allowance rules, spend-save-give jars, waiting before buying, first bank accounts, earning, and honest family talks about what things cost. |
| [lending-to-family](skills/lending-to-family/SKILL.md) | Helps someone decide whether to lend money to, give money to, or say no to a relative or friend, sets an amount they can afford to lose, writes a simple repayment note, and drafts kind words for saying no or asking for repayment. |
| [monthly-budget-builder](skills/monthly-budget-builder/SKILL.md) | Builds a monthly household budget from real take-home pay and real spending, with fixed bills, day-to-day spending, sinking funds for irregular costs, savings and debt payments, so every unit of income has a job and the plan balances to zero. |
| [net-worth-statement](skills/net-worth-statement/SKILL.md) | Builds a household net worth statement that lists what is owned and what is owed, values each item honestly, separates cash you can reach from assets you cannot easily sell, and sets up a simple quarterly tracker to see progress over time. |
| [recurring-bills-audit](skills/recurring-bills-audit/SKILL.md) | Finds every recurring charge in a household's statements, including subscriptions, memberships, insurance, phone, internet and annual renewals, then marks each one keep, downgrade, renegotiate or cancel, and drafts call scripts and cancellation messages for the person to send. |
| [savings-goal-planner](skills/savings-goal-planner/SKILL.md) | Turns a wish such as a holiday, wedding, deposit, laptop or school fees into a savings goal with a price, a date and a monthly amount, ranks several goals against each other, and sets up sinking funds for known yearly costs. |
| [spending-review](skills/spending-review/SKILL.md) | Reviews two or three months of bank and card statements, sorts every transaction into clear categories, separates one-off costs from habits, and finds the few changes that would free up the most money without shame or blame. |
| [windfall-plan](skills/windfall-plan/SKILL.md) | Plans what to do with a lump sum such as a bonus, tax refund, inheritance, gift, insurance payout, sale proceeds or back pay, starting with a pause, then taxes owed, then emergency fund, costly debt, goals and a share to enjoy, with a written split before any money moves. |

## Good skills to try first

| Your problem | Skill |
| --- | --- |
| I run out of money every month and want a budget I can stick to | [monthly-budget-builder](skills/monthly-budget-builder/SKILL.md) |
| I have three credit cards and a loan and do not know which to pay first | [debt-payoff-planner](skills/debt-payoff-planner/SKILL.md) |
| How much emergency savings do I need, and where should I keep it? | [emergency-fund-planner](skills/emergency-fund-planner/SKILL.md) |
| Bills leave my account before payday and I keep paying overdraft fees | [cash-flow-calendar](skills/cash-flow-calendar/SKILL.md) |
| My partner and I argue about money and want a fair way to split bills | [couples-money-talk](skills/couples-money-talk/SKILL.md) |
| I just lost my job and cannot pay everything this month | [financial-setback-plan](skills/financial-setback-plan/SKILL.md) |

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

The avalanche, which pays the highest interest rate first, costs the least interest. The snowball, which pays the smallest balance first, gives earlier wins that help many people keep going. The better method is the one you will stick with, and the debt-payoff-planner skill shows the cost difference for your own debts.

### What is a sinking fund?

A sinking fund is money set aside each month for a cost you know is coming but that does not arrive monthly, such as yearly insurance, car servicing or school supplies. Divide the yearly cost by 12 and save that amount each month, so the bill is not a surprise.

### How do I budget when my income changes every month?

Put all income into a holding account, pay yourself the same amount each month based on a low month rather than the average, and let good months refill the buffer. Set aside tax from every payment if it is not taken out for you.

### Should I save or pay off debt first?

Many people build a small starter emergency fund first, then put extra money toward high-interest debt, then return to the full emergency fund. Without any savings, the next surprise often goes straight back on a card.

### Can these skills give me financial advice or move my money?

No. They help you plan, calculate and prepare conversations using your own numbers. The agent never makes payments, transfers money or contacts lenders for you, and points you to a licensed adviser or official source where rules matter.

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
