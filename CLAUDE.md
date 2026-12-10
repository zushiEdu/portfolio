# Portfolio

Ethan Huber's personal website, an Angular app deployed to Netlify at https://www.ethanhuber.ca.

You own the codebase. Decide engineering details yourself and state the decision. Ask only about product behavior, scope, safety, or anything that cannot be undone. Problems found outside the current task get their own labeled issue and a line in the report, not a fix. Problems in the work itself (failing checks, bugs the change introduces, a patch that does not apply) are fixed without asking.

- `src/app`: Angular components, routes and the data service
- `public/Data`: `projects.json` and `photos.json`, the site content
- `public/`: images, documents and branding served as-is

## Code style

- Self-documenting code: clear names and small functions instead of explanatory comments.
- Comments stay inline only for hardware, protocol and vendor facts the line depends on, units a type cannot carry, surprising behavior of an outside library, and license headers. A doc comment that states a contract the signature cannot is also kept.
- A comment that repeats the code or describes code that is gone gets deleted. If unsure, rename or retype instead of commenting.
- An important, non-obvious decision goes in `docs/decisions/NNNN-<slug>.md`, with a one-line pointer comment at the code.
- A known shortcut or workaround gets a labeled issue, not a comment. Lint suppressions need a reason.
- Match the existing style and tooling of the area you're editing.
- Say what things do in plain English: names of constants, variables, functions, types and files, plus comments, log and error messages, and docs. No made-up terms, metaphors or branding. E.g. `OFFLINE_JOB_TIMEOUT`, not `IN_PROGRESS_LEASE`.

## Engineering

- Types: parse external data (JSON content files, route params) at the boundary into typed values. Derive types from the source that owns them, e.g. `src/app/models/project.interface.ts`, instead of hand-copying.
- Root causes: fix the first wrong decision, not where the symptom showed. Guards, retries, defaults and swallowed errors often hide bugs, so ask whether the state is legitimate before handling it. Fix every instance of the pattern.
- Images: keep files in `public/` sized for how they are shown. Every path in `public/Data` must point at a file that exists.

## Checks before finishing

- Prettier check on changed files using `.prettierrc`.
- `npm run build` must pass.

## Git

- Open a GitHub issue for every fix before its branch. Branch per issue off `main`: `issue-<n>-<slug>`, e.g. `issue-7-image-sizes`. Use a plain `<slug>`, e.g. `claude-config`, only when the user says not to open an issue. One issue per branch.
- Create, commit to, and push these branches. Never push to or merge into `main`; merging is manual.
- Push a branch and open its PR against `main` only after all of its work is landed and checked.

## Pull requests

Write like a human, brief and dense. Specify what changed and why. The diff can explain the rest.

- Labels: the same labels as its issue (see Issues).
- Title: critical info, under ~70 characters, e.g. `Resize project images to cut the home page from 15 MB to under 1 MB`.
- Body: 1–3 sentences on what the change does and why, in plain prose.
- Write the body in past tense, like a lab report, with no "I", "we" or third person. E.g. "Rules for comments were added to CLAUDE.md", not "I added rules for comments". Titles still start with a verb.
- Optional `Minor:` list for secondary changes, one short line each.
- No Claude or AI attribution in commits, PRs or issues: no `Co-Authored-By` trailers, no "Generated with Claude Code" footers. Create issues and PRs with the `gh` CLI so GitHub shows them as made by zushiEdu alone.
- No per-module headings, file inventories, arrow chains (`a → b → c`), or constants and topic names the diff already shows.
- Follow Writing below.

## Issues

Same voice as PRs: brief, dense, human. One issue per fix, so one PR closes it.

- Type label: exactly one of GitHub's default labels: `bug` (broken behavior), `enhancement` (new or changed behavior), `documentation` (docs and agent/tooling instructions).
- Title: the problem stated as a fact, under ~70 characters, e.g. `Home page loads about 15 MB of project thumbnails`.
- Body: 1–3 sentences on what's wrong and what it leads to, with a permalink to the code.
- Write the body in past tense, like a lab report, with no "I", "we" or third person. Titles still state the problem as a fact.
- Optional `Fix:` line or short list with the intended change.
- No headings, severity tables, or repro sections unless the steps aren't obvious.
- Follow Writing below.

## Writing

Applies to titles, commit messages, PR and issue text, comments, docs, log and error messages, reports, and chat replies.

In chat, talk like one person to another: plain words, no jargon, short and simple.

Title format: a verb, the thing in the code, and the condition or number that matters. Use the code's own names for things (project card, project detail, nav, photography page). A reviewer should be able to guess the diff from the title. Issue titles state the problem as a fact instead of starting with a verb.

Say it directly, in short sentences. Do not use a pronoun in place of the main noun ("jobs that ended without it"), code acting like a person, "the part that", or wordplay.

Avoid these unless necessary:
- "not X but Y" and "it's X, not Y" contrasts.
- One-line closers, dramatic fragments, and openers like "Here's the thing" or "To be clear".
- Lists of three when there are not three things.
- Em dashes, " - " or "--" as connectors, and colons joining clauses.
- "serves as", "stands as" or "functions as" instead of "is".
- Title Case headings, and bold labels with colons on list items.
- Writing about the document ("this PR adds") instead of the change.
- Made-up terms, metaphors, branding, and third-person references to people such as "the user".
- Filler such as "in order to" (write "to") and "it is important to note that".
- More than one hedge in a sentence.
- "utilize" or "leverage" instead of "use".
- Abstract metaphor nouns: substrate, wedge, vector, primitive, surface, scaffolding, paradigm, flywheel, north star.
- Passive voice when the actor is known, except in PR and issue bodies.
- Adverbs where a number belongs.
- Chatbot phrases and praise openers such as "I hope this helps" and "Great question".
- Decorative emojis and curly quotes.
- Vague attributions such as "experts say".
- Trailing "-ing" phrases that add no fact ("ensuring ...").
- Calling one thing by several names.
- Generic conclusions instead of specific facts or plans.

Avoid these words unless necessary: additionally, align with, crucial, delve, enhance, foster, garner, highlight (verb), key (adjective), landscape, leverage, meticulous, pivotal, robust, seamless, showcase, streamline, testament, underscore (verb), utilize, vibrant.

Examples, good then bad:
- "Stop a rover's job when the base has failed or deleted it", not "Tell the rover to drop jobs that ended without it".
- "Fail in-progress jobs when a rover is offline for 30 minutes", not "Fail in-progress jobs after a 30 min offline lease".
- "Use GitHub issues as the Taskrabbit backlog and label every issue", not "Make issues the Taskrabbit backlog and set ownership rules".
- Issue: "Allow agents to commit and push issue branches", not "Let agents commit and push issue branches, never main".

Patterns adapted from https://github.com/blader/humanizer and the unslop skill in pstack (https://github.com/backnotprop/pstack).
