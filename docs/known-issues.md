# Known Issues - LeaseUpNoles (Increment 3)

These are the issues that remain open at final submission and are not resolved by a pull request. Each one is labeled `known-issue` on GitHub and explained here, so they are documented on purpose and not abandoned. The same list appears in the known-issues section of the Increment 3 progress report.

## Stretch features not built (not planned for this release)

These were listed in the project proposal and the Requirements Document (RD) as stretch goals ("if time allows"). The seven core features were completed first, as planned, and the team did not have time for the stretch features. The app is fully usable without them.

| Issue | RD requirement | What it would add                                | Why it is not done                                                                  |
| ----- | -------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------- |
| #36   | FR8            | Favorites/saved listings for registered users    | Stretch goal; core features took the whole schedule                                 |
| #37   | FR9            | Side-by-side comparison of 2-3 saved listings    | Depends on #36                                                                      |
| #38   | FR10           | Map view with visual pins                        | Stretch goal; would need an outside map service that is free to use (NFR3.3)        |
| #39   | FR11           | Real driving/walking distance from a mapping API | Opt-in stretch goal; paid mapping APIs conflict with our no-cost requirement (NFR3) |

## Core issues closed without a separate pull request

These two issues were planned as their own pull requests, but their work was done as part of other features, so we are not doing a separate PR for them.

- **#25 Row-Level Security policies:** The policies themselves are built and in use: guests can read listings and reviews, logged-in users can insert their own review (one per listing), and admins can add, edit, and delete listings and delete reviews. They were added in the migrations for reviews (#22/#24, #23) and admin tools (#26/#27), and are listed in the IT document. We did not write a separate policy document or PR.
- **#29 Unit tests:** The unit tests were written with each feature, not in one PR. The suite has 80 tests covering the Haversine calculation, filter and sort logic, review validation, the average rating calculation, listing validation, and the seed data (`npm test`).

## Other known limitations

- **Performance was not timed.** Filtering and sorting run in the database and distances are stored, so pages are fast with the seed data, but we did not measure load time with a tool (NFR4.3).
- **Seed script distance constant.** `scripts/seed-listings.ts` has a campus reference point (30.4419, -84.2985) that differs from the Westcott Fountain point used by the database (30.44072, -84.29115) and the RD. The stored distance comes from the database trigger, so listing distances are correct, but the constant in the seed script is misleading and should be removed or aligned in future work.
- **Display name is optional at sign up.** A user who leaves it blank has their reviews shown without a name.

## Open issues at submission

Any issue that is still open when we submit is listed above or is covered by its own pull request. All other issues were closed by merged pull requests linked with `Closes #N`.
