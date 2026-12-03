# aim
name: Aim
short: Build a solo software business

## Definition
A self-serve software product business that produces earnings on its own, where the owner's only regular work is maintenance.

## Constraints
- There are no employees. The owner and the AI do all the work.
- The product is the same for every customer.

## Measures
- Earnings are at the earnings target for the required number of months in a row.
- In those months, the owner's only regular work was maintenance.
- In those months, each new user and each new customer found the product, started with it and, if they pay, paid with no work from the owner or the AI for that one user or customer.

## Terms
- Owner: the one person who has this intention and who makes the decisions.
- Product: a piece of working software. Its value comes from the program when it runs.
- User: a person who uses the product.
- Customer: the party that pays. A customer can be a user who pays to use the product, or a different party that pays because of the users.
- Self-serve: a user or a customer can find the product, start with it and pay with no work from the owner or the AI for that one user or customer.
- Earnings: money in minus money out, for one month. Which costs count is not yet defined.
- Earnings target: the earnings for one month that the owner wants. The owner sets it.
- Regular work: work that repeats. How often it must repeat is not yet defined.
- Maintenance: repair of a thing that worked and has decayed.

## Owner sets
- Earnings target (money for one month).
- Required number of months in a row.

## Notes
- The user and the customer are not always the same. Ask the owner who uses the product and who pays.


# pmf
name: Product/Market Fit
short: Product/Market Fit
caption: Users pay, use and stay
frame: yes
next: mbf (measures true)

## Definition
A real group of users with a real problem, for whom the status quo solution is insufficient enough that they are motivated to switch, and a solution that they switch to willingly and that is paid for, by them or by a different party that pays because of them.

## Constraints
- Do only work that pays back now. Work that pays back only if the product succeeds must wait.

## Measures
- A number of users of one kind use the product again and again through the proof window.
- Money comes in because of those users: they pay, or a different party pays because of them.
- The users and the customers do not churn in the proof window.

## Terms
- Status quo solution: what the users do today to solve the problem.
- Pays back now: work pays back now when it puts something in front of real users, or gets an answer from them.
- Users of one kind: what makes two users the same kind is not yet defined. Ask the owner.
- Proof window: the length of time in which a user must pay and use the product to count as proof. The owner sets it.
- Churn: a user stops using the product, or a customer stops paying.

## Owner sets
- Number of users needed for proof, and what counts as proof that money comes in.
- Proof window (length of time).

## Notes
- The spirit of the constraint: do not invest now in things that pay back only later. It is about new investment.
- Nothing has to be repeatable or scalable yet. But it can be. The constraint does not say that work must be done by hand.
- If a thing is built already, using it is often the cheapest way.


# mbf
name: Market/Business Fit
short: Market/Business Fit
caption: Channels repeat and pay back
frame: yes
next: scale (can grow), leave (cannot grow), pmf (go back)

## Definition
A repeatable way to bring in users of the proven kind, who each bring in more money than they cost to get, in a flow that earns enough to be worth the owner's time.

## Constraints
- Do only work that pays back now. A channel can grow in steps, and each step is paid for by the proof from the step before. Automation waits.
- The work stays inside the budget.

## Measures
- For each channel that counts: users of the proven kind came in for the required number of periods in a row.
- For each channel that counts: its users have brought in more money than it cost to get them.
- For all those channels together: the earnings for one period are at least the upkeep amount.

## Terms
- Proven kind: the users of one kind for whom the measures of Product/Market Fit are true.
- Channel: a way to bring users to the product.
- Period: a length of time that the owner sets, for example one month.
- Budget: an amount of time, or a number of channels to test, that the owner sets before the work starts.
- Upkeep amount: the earnings for one period that make the upkeep worth the owner's time. The owner sets it.

## Owner sets
- Period, required number of periods in a row, budget, upkeep amount.

## Notes
- Measures true, and the owner believes the business can grow more: Automate and Scale. The owner does not believe it: Automate and Leave. Budget used up: Product/Market Fit again, a new budget, or stop.


# scale
name: Automate and Scale
short: Automate and Scale
caption: Earnings at the target
frame: yes
next: leave (stop growing), mbf (go back)

## Definition
The proven business earns at the earnings target, and the owner's regular work is down to maintenance only.

## Constraints
- The product and the proven kind of user stay the same.
- Each change adds more to earnings than it costs. The cost includes the owner's time and the maintenance that the change adds later.
- A new channel passes the measures of Market/Business Fit before the owner invests in it.

## Measures
- Earnings are at the earnings target for the required number of months in a row.
- In those months, the owner's only regular work was maintenance.

## Terms
- Lever: one of five numbers that change earnings: customers in, customers out, money from each customer, cost in money, and cost in the owner's time.

## Notes
- This frame is a draft. It is not confirmed.


# leave
name: Automate and Leave
short: Automate and Leave
caption: Same size, less work
frame: yes
next: scale (grow again), mbf (go back)

## Definition
The proven business stays at its current size, and the owner's regular work is down to maintenance only.

## Constraints
- The product, the proven kind of user and the channels stay the same.
- Each change removes more work or cost than it adds in maintenance.

## Measures
- For the required number of months in a row, the owner's only regular work was maintenance.

## Notes
- This frame is a draft. It is not confirmed.
