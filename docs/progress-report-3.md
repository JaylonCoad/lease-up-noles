# Progress Report

**Increment 3**
**Group LeaseUpNoles**

## 1) Team Members

| Name | FSU ID | GitHub ID |
| --- | --- | --- |
| Andrea Miranda | acm23c | andreacmiranda |
| Jaylon Coad | jxc22 | JaylonCoad |
| Caleb Joseph | Csj23a | Caleb-Joseph |
| Jonathan Norton | jmn24 | jonathan-norton |
| Pedro De Lana | pd23b | pedrode1ana |

## 2) Project Title and Description

**LeaseUpNoles** is a Tallahassee-focused web app where FSU students can search off-campus housing by price and straight-line distance to campus, and read reviews left by other students who have actually lived there.

Live site: https://lease-up-noles.vercel.app

## 3) Accomplishments and overall project status during this increment

During this increment, our team finished the remaining core features of the application and completed our final documentation.

**Student reviews.** Logged-in students can now rate a listing from one to five stars and leave a comment. The database enforces the rules for reviews: each student can post one review per listing, and comments are capped at 1,000 characters. The review form shows a live character count as the student types and a thank-you message after posting. Each listing's detail page now shows all of its reviews, the average rating, and the display name of each reviewer, so reviews feel more trustworthy and less anonymous. We also added fictional students and sample reviews to our seed data, so every listing has reviews to test with.

**Admin tools.** Admins have a dashboard where they can add, edit, and delete listings, and a separate page for removing reviews. Deleting a listing or review asks for confirmation first, so nothing is removed by accident. When an admin adds or edits a listing, the form checks the input first, for example that rent is a valid amount and that the coordinates fall within the Tallahassee area.

**Security.** Our Row-Level Security policies are complete and enforced in the database itself, so the rules hold even if someone skips the website and calls the database directly. Guests can read listings and reviews, students can submit reviews only as themselves, and only admins can change listings or delete reviews. We then ran a security and input-validation audit, which confirmed these permissions, confirmed that a student cannot promote their own account to admin, and confirmed that a script typed into a review comment displays as plain text instead of running.

**Accessibility and mobile.** We completed a final accessibility and responsive pass. We raised color contrast to meet WCAG AA in both light and dark mode, added a visible keyboard focus ring to the sort menu, enlarged the slider handles to meet the minimum touch target size, and made the comment counter say "(over limit)" in words instead of relying on red text alone, which also helps colorblind users and screen readers.

**Documentation.** The final Requirements Document now matches what we built: use cases have moved from planned to built, their flows describe how the app actually behaves, the class diagram points to the real code files, and the stretch features are marked as not built. The final Implementation and Testing Document covers our technologies, our automated and manual testing, and the results of the security audit. We also added a known issues document to the repository.

**Overall status.** All seven core features in our proposal (FR1 to FR7) are built, tested, and deployed. All 80 automated unit tests, across 7 test files, are passing. These cover distance calculation, filtering, sorting, review validation, review display, admin listing validation, and the seed data.

## 4) Challenges, changes in the plan and scope of the project and things that went wrong during this increment

**Challenges:** Our main challenge this increment was coordination. Several features depended on each other: the admin tools needed the review features in place, and the final documents needed the code to be finished before they could describe it accurately. We handled this by finishing the review features first, then the admin tools, and updating the documents last so they matched what was merged into the main branch.

**Changes in plan or scope:** The one change from our original plan is that we did not build the stretch features: favorites, side-by-side comparison, a map view, and real driving or walking distance from a mapping API (Issues #36 to #39). These were listed in our proposal as goals "if time allows." We chose to spend the remaining time making the core features solid and secure instead. These features are documented as known issues in Section 6.

**Things that went wrong:** Nothing major went wrong. Manual testing found a few defects, and all were fixed before final submission: reviews could not be saved until the review migration was run on the database, the thank-you message disappeared right after posting, the comment box silently cut text at 1,000 characters (we replaced this with a live counter and server-side rejection), and reviews showed no author name until we added the reviewer names function. These are recorded in the Implementation and Testing Document.

## 5) Team Member Contribution for this increment

- **Andrea Miranda:** Displayed all reviews, the average rating, and each reviewer's display name on the listing detail page (Issue #23), updated the use case descriptions in the final Requirements Document (Issue #31), and completed the accessibility and responsive QA pass, including color contrast, keyboard focus, touch target sizes, and the comment counter (Issue #40).
- **Jaylon Coad:** Built the review submission form with database-enforced validation, a live character count, and a thank-you message (Issues #22 and #24), seeded fictional students and sample reviews (Issue #28), wrote the known issues document, finalized the Implementation and Testing Document with Caleb, and reviewed and merged most of the team's pull requests.
- **Pedro De Lana:** Updated the Requirements Document now that reviews and admin tools are built: moved use cases from planned to built, rewrote their flows to match the app's actual behavior, linked the class diagram services to the real code files, and marked the stretch features as not built. Also reviewed and merged the review submission pull request.
- **Jonathan Norton:** Built the admin dashboard for adding, editing, and deleting listings (Issue #26) and the review moderation page with delete confirmation (Issue #27), added input validation to the admin listing form with unit tests, wrote the admin portion of the Row-Level Security policies so only admins can change listings or delete reviews, and drafted this progress report (Issue #47).
- **Caleb Joseph:** Completed the security and input-validation audit (Issue #41). He tested how review comments are displayed, verified database permissions for guests, students, and admins, confirmed that a student cannot promote their account to admin, ran the 22 existing validation and display tests, checked session behavior after logging out, and documented the results in the Implementation and Testing Document.

## 6) Known issues and future work

This is the final increment, so there is no next increment planned. The stretch features (#36 to #39) were closed as "not planned" and are labeled `known-issue` on GitHub. Issues #25 and #29 were closed because their work was done as part of other pull requests. Each is explained in more detail in [`docs/known-issues.md`](known-issues.md).

**Stretch features not built**

| Issue | Requirement | What it would add |
| --- | --- | --- |
| #36 | FR8 | Favorites and saved listings for registered users |
| #37 | FR9 | Side-by-side comparison of 2 or 3 saved listings (depends on #36) |
| #38 | FR10 | Map view with pins (would need a free outside map service) |
| #39 | FR11 | Real driving and walking distance (paid mapping APIs conflict with our no-cost requirement) |

**Core issues closed without a separate pull request**

- **#25 Row-Level Security policies:** The policies are built and in use. They were added in the migrations for the review features and the admin tools rather than in a separate pull request.
- **#29 Unit tests:** The tests were written alongside each feature rather than in a single pull request. The suite has 80 tests and runs with `npm test`.

**Other known limitations**

- Page load time was not measured with a tool. Filtering and sorting run in the database and distances are stored ahead of time, so pages are fast with our seed data.
- The seed script contains a campus reference point that differs from the Westcott Fountain point used by the database. Stored distances are still correct because they come from the database, but the constant should be removed or aligned in future work.
- A display name is optional at sign up, so a student who leaves it blank has reviews shown without a name.

If the project continues, the next steps would be the four stretch features above, starting with favorites, since side-by-side comparison depends on it.

## 7) Stakeholder Communication

To our stakeholders,

Here is our final update on Lease Up Noles, our platform to help FSU students find off-campus housing in Tallahassee and share honest reviews of where they have lived.

**What's finished**

The website is complete and live. Students can create an account, browse Tallahassee listings, filter by rent, bedrooms, and distance to campus, and sort the results. They can now also read reviews from other students, see each listing's average rating, and leave a review of their own. Our team has tools to keep listings up to date and to remove inappropriate reviews.

**Safe and accessible**

We tested the site to make sure students can only post reviews as themselves and that only our team can change listings or remove reviews. We also checked that the site is easy to read and use on phones, with a keyboard, and for students with color vision differences.

**What we didn't get to**

A few extra features we hoped to add, such as saving favorite listings and a map view, did not make it into this release. We chose to spend our remaining time making sure the main features were reliable and secure, much like finishing the walls and wiring of a house before adding the furniture. These ideas are documented so they can be added in the future.

**Thank you**

Thank you for following our progress this semester. If you have suggestions for what would make the site more useful to students, we would be glad to hear them.

Best regards,
The Lease Up Noles Team

## 8) Link to video

Our video did not record the team's cameras, so you can only hear our voices over the screen demo. We attached a screenshot as proof that we all took part.

https://drive.google.com/file/d/11lLsxvmaAUAPw3x2foLDpFTZUQUs4wcd/view?usp=sharing

![The LeaseUpNoles team presenting the live site during the Increment 3 video](images/increment-3-video.jpg)
