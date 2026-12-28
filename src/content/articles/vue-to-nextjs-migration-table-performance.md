## How a Table Performance Problem Turned Into Our Migration From Vue.js to Next.js

Sometimes you don't plan to migrate an entire application to a new technology. You just try to fix one problem, and that problem eventually makes you question your existing approach.

That's pretty much what happened with us.

At the company where I work, tables are a very important part of the product. A lot of our daily operations depend on them. Users work with large datasets, multiple columns and different actions, so the table experience needs to be smooth.

We were using Vue.js with PrimeVue DataTable, and for a while, it worked fine.

But as the application grew, things started getting difficult.

## The problem started with tables

Our tables were getting bigger. More records, more columns and more things happening inside each row.

We started noticing that rendering large datasets wasn't as smooth as we wanted it to be.

Initially, we thought we could solve this by optimizing what we already had.

We tried PrimeVue's virtual scrolling. We also started optimizing components, reducing unnecessary rendering and improving the existing code.

It helped, but not enough.

Even after all these changes, we were practically struggling beyond 500–600 records. And the experience on lower-end devices was even worse. Sometimes the rendering wasn't proper, scrolling wasn't smooth and the whole experience felt stuck.

For an application where users work with tables almost every day, this wasn't something we could just ignore.

## We tried optimizing, but there was still a limit

At this point, we had already spent time improving the existing implementation.

We could keep optimizing it, but we started asking ourselves a question:

**Are we trying too hard to make an existing solution work when we should probably rethink the solution itself?**

That's when the idea of building our own table came up.

Instead of depending on PrimeVue DataTable, what if we built a custom table that worked according to our actual requirements?

But there was another side to this.

Building a table isn't just about rendering rows and columns.

There are so many things involved:

- Handling large datasets.
- Smooth horizontal and vertical scrolling.
- Managing 30+ columns.
- Keeping rendering efficient.
- Handling different table features.
- Making everything reusable across modules.

Doing all of this manually would take a lot of development time.

So naturally, we had another discussion:

**Is building a custom table really worth all this effort?**

We weren't sure initially.

## Then Claude Code came into the picture

Around that time, we started exploring Claude Code.

We thought about how we could use it to experiment with our idea instead of spending days building everything before knowing whether the approach would actually work.

We started discussing different possibilities within the team and tried building a demo.

The idea was simple: let's first see whether we can get a better result with a custom implementation.

Once we had something working, we showed the demo to our manager and founder.

They appreciated the approach, and that gave us the confidence to take it further.

For me, this was an interesting moment because an idea that initially came from a table performance issue was now becoming something we could actually implement across the product.

And we started building it.

## From one table to multiple modules

After the demo, we started developing the table implementation further.

We didn't want to build something that worked only for one particular screen. The idea was to make it flexible enough to be used across different modules.

As we kept working on it, we started improving the implementation and using it in more places.

And slowly, things started changing.

We were no longer just trying to fix the limitations of the old table component. We were building something that was designed around the requirements of our application.

At the same time, this also became one of the reasons we started moving our existing modules from Vue.js to Next.js.

It wasn't an overnight migration.

We started with modules, improved them, and gradually moved more parts of the application to the new stack.

## What changed after moving to Next.js?

The difference was quite noticeable in our table-heavy screens.

Earlier, we were struggling around 500–600 records with the experience we wanted.

With our new implementation, we were able to handle up to 2,000 records with more than 35 columns.

And the part I personally find more important is that it also works on lower-end devices.

We wanted more data on the screen without making the experience frustrating for users. That's what we were trying to solve from the beginning.

Here's a simple comparison:

| | Earlier | New implementation |
|---|---|---|
| Framework | Vue.js | Next.js |
| Table | PrimeVue DataTable | Custom table |
| Records | Around 500–600 | Up to 2,000 |
| Columns | Large tables caused performance issues | 35+ columns |
| Lower-end devices | Rendering issues and lag | Much smoother experience |

These numbers are based on our practical experience with the application, not a claim that every Next.js table will automatically perform better than Vue.js.

The implementation and optimization matter just as much as the framework.

## What I learned from this

There are a few things I took away from this experience.

**1. Don't keep optimizing without questioning the approach.**

Sometimes we get so focused on fixing the existing implementation that we forget to question whether it's the right solution in the first place.

**2. Building something custom isn't always the answer.**

We considered building everything ourselves, but we also had to think about the time and effort involved. The right decision came after experimenting and discussing it with the team.

**3. AI tools can change how quickly we experiment.**

Claude Code helped us move from discussing an idea to actually having a demo that we could show and evaluate. But the decisions, discussions and validation still needed the team.

**4. Migration is not just about changing frameworks.**

Moving from Vue.js to Next.js wasn't simply converting components from one syntax to another. We also had to rethink how some parts of the application should work.

## Final thoughts

Honestly, I didn't expect a table performance issue to become such a big part of our frontend migration.

We started with PrimeVue, tried virtual scrolling, optimized components, reached a point where we weren't getting the results we wanted, discussed building something custom, experimented with Claude Code and eventually started moving modules from Vue.js to Next.js.

And we're still improving things as we go.

For me, the interesting part wasn't just going from 500–600 records to 2,000 records.

It was seeing how a problem that we initially thought could be solved with a few optimizations eventually made us rethink the way we were building our application.

**Sometimes the best improvement doesn't come from writing more code. It comes from asking whether you're solving the problem in the right way.**

That's one thing this experience taught me.
