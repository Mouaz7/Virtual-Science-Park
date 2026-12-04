# Project status

What the data looked like at the end of the hackathon, what was built versus
reused, the known limitations and the next steps. For how each part works, see
the [technical reference](../architecture/technical-reference.md).

## Data status

The hosted database on the evening of 2026-11-14, Swedish time. The numbers
come from the read-only scripts and `eval_runs`, as recorded at the time; they were not read again for this document. Run `npm run profile:status`, `npm run sources:status` and
`npm run cost` for today's numbers.

**Members** (`npm run profile:status`, about 22:00): 56 members, all
profiled: 50 `profiled`, 6 `thin`, 0 `failed`. The thin ones are ballou (its
website's certificate has expired), karlskrona-kommun (its website needs
JavaScript), blekinge-business-incubator, dnv-cyber, kingspan-baga and nexer:
each had only 2 of 7 fields supported by quotes. The profiles are from the
lightning model.

**Sources and opportunities** (read 23:20 to 23:24): 9 sources, 6 live and
3 hand-entered. 190 opportunities, test rows left out:

| Source | Label | Opportunities |
| --- | --- | --- |
| EU Funding & Tenders | live | 135 |
| Vinnova | live | 15 |
| Energimyndigheten | live | 11 |
| Blue Science Park news | live | 4 |
| Tech Concept Lab | live | 1 |
| Curated testbed list | hand-entered | 11 (16 of 27 left out: a dead link, or ri.se's bot check) |
| Regional funding | hand-entered | 8 |
| BSP and MTC event series | hand-entered | 5 |

So 166 come from live sources and 24 were typed in by the team (they
describe real offers, links checked 2026-11-14). The sixth live source is
BSP's member list (56 members, last import 15:55). 15 old fixture
opportunities are kept out of every ranking.

**Tags** (23:20): 79 of 190 opportunities and 27 of 56 members had no tag.

**Model use** (`npm run cost`, read 23:25): one run of everything took
4,585,962 tokens and 1,730 model calls (free at the time, on NVIDIA's API). This
over-counts: the judge line adds up every recorded judge run, re-judges
included. One Scout brief: 34,897 input and 1,943 output tokens, 8 calls.
Copilot turns do not record tokens yet.

`npm run cost` now prices each step at Claude list prices (Haiku $0.10 and
$0.50 per million input and output tokens for prompts up to 100K, Sonnet $2
and $10). On the same recorded runs that gives about $2.12 for everything
once, $9.17 a month with everything redone weekly, $0.16 per member per month
(56 members) and $0.08 for one Scout brief before prompt caching. The tokens
were counted by NVIDIA's tokenizer, so these are estimates until Claude runs
are recorded.

**Evals** (`eval_runs`):

| Eval | Result | Stored |
| --- | --- | --- |
| Quote check | 314 of 419 profile quotes found on the page; 85 of 448 fields stored as missing | 22:28 |
| Profile accuracy | 0 of 23 gold claims hand-checked: not measured yet | 22:28 |
| Matching | 1,027 of 1,120 ranked public rows kept (new model, the judge prompt before `97013d0`) | 22:28 |
| Red team | 44 of 44 (41 of 44 at 22:07, 44 of 44 at 22:14) | 22:20 |
| Privacy | 17 of 17 | 20:36 |
| Link check | 184 of 186 ok, 2 broken | 22:29, before the EU topic lookup and the "cannot verify" outcome (commit `b985293`, 23:35) |

**In flight at 23:30:** a second re-judge of every match with the tightened
judge prompt (see "Judge"), then the week cards, `npm run eval` and
`npm run check:links` again. The cards in the database then (327 for 56
members, week of 9 Nov) were built at 22:27, before it. The matching, card,
tag and link numbers above change with it.

> TO FILL, after the re-judge: judged, kept and rejected public
> and personal matches, untagged opportunities and members, and week cards,
> with the time they were read.

## Built versus reused

**Reused:** Next.js, React, Tailwind and shadcn/ui; Supabase (Postgres,
sign-in, row-level security) with pgvector; Drizzle; Inngest for jobs and
schedules; the Claude API (NVIDIA's free model API until 2026-11-15); Voyage
AI embeddings; Resend; Mozilla
Readability, cheerio and linkedom for page text; Zod; Vitest and Playwright.
Data comes from public sources: BSP's and Tech Concept Lab's websites,
Vinnova's open data and funding search, the EU Funding & Tenders search and
Energimyndigheten's call list.

**Built in the hackathon:** the page fetcher and snapshots, the quote check,
the member import, the profiler with its thin rule and refresh, the eight
collectors with recorded fallbacks and cached mode, the tagger and
embeddings, the matching SQL with its two modes, the judge and its checks,
the week cards, the job chain that re-ranks and rebuilds the cards after a
profile change, the trend analyst, the connection finder, the link checker,
the evals (including the red team), the row-level security policies, the
Copilot (scope policy, classifier, tools, our own tool loop, output check,
side panel), Scout (store, live funder and keyed web search, research loop,
checked brief), the digest email, the injection detector and demo, the data
labels, the Swedish interface, the Playwright walk-through, and every
screen.

## Known limitations

Collected from the sections above and the code, 2026-11-14.

- **Claude not measured yet.** Since 2026-11-15 every model call runs on
  Claude Haiku 5.5 or Sonnet 5.5, but no eval has been run on Claude: every
  result in these documents is from NVIDIA's free models, and the NVIDIA model was
  picked on small samples (15 judge entries, 10 texts). The profiles, the stored connections, the injection demo run and the two Scout
  pre-run briefs were made with the smaller lightning model. With it, the
  profiler's retry saved 2 of 87 failed fields and about one area in six
  failed the trend-note checks. Tags are noisy: at 23:20, 79 of 190
  opportunities and 27 of 56 members had no tag.
- **Where the judge draws the line depends on the model and the prompt.**
  With the earlier model it rejected 1,209 of 2,035 judged public rows; with
  the new model and the same prompt it kept 92 % (1,027 of 1,120), some
  clearly unrelated. The prompt was tightened (commit `97013d0`) and a second
  re-judge was running at 23:30; its numbers go in the "TO FILL" block under
  "Data status". No person has rated the keep or reject line yet.
- **Rate limits and cost.** Claude's limits are the tier limits of the
  account behind `ANTHROPIC_API_KEY`, and every token is paid (see "Model
  use" under "Data status" for the estimate); the SDK retries a 429 itself.
  Voyage without billing allows 3 requests a minute.
- **Scout's live and web search are not proven end to end.** The funders'
  live searches answered in real runs, but no full brief from a live search
  has been shown (both runs ran out of time on rate limits), and Tavily and
  Brave have never been called (no key).
- **Hand-entered sources.** Regional funding, the testbed list and BSP's event
  series are typed in by the team, labelled "Hand-entered" and change only
  when the team edits them. Only 11 of 27 testbeds are stored: the rest have
  a dead link, or sit on ri.se, which answers scripts with a bot check, so
  the RISE pages were never checked.
- **Link check limits.** ri.se and energimyndigheten.se answer 200 for a
  missing page, so their links are "cannot verify by script". A working link
  does not prove the page still says what we stored.
- **Database connections.** The hosted database's session pooler allows 15
  clients and each process opens up to 5. Local runs already hit the limit
  (`EMAXCONNSESSION`); on Netlify every warm function instance and job step
  holds its own. `docs/operations/deploy-checklist.md` recommends the transaction pooler
  for Netlify's `DATABASE_URL` (not tried yet).
- **Two places can fire the schedules.** A local `npm run inngest:dev` left
  running fires the same crons against the same hosted database as Inngest
  Cloud does once the deployed site is synced. Stop it at night.
- **Quotes prove presence, not support.** A quote is on the page word for
  word, but it may not support the value: EmbeddedArt's "UV-sensors" passes
  although "UV" there probably means underwater. Accuracy is not measured
  until the hand-check is done.
- **Pages drawn by JavaScript** cannot be read, and the fetcher does not read
  `robots.txt`. The member list import reads BSP's site live even in cached
  mode.
- **Verified by tests and over HTTP more than by hand.** The screens were
  checked with unit and integration tests, HTTP requests and the Playwright
  walk-through (`npm run e2e`); the staff session and the timed test have not
  been run (no results files yet). The red team is 44 cases written by the
  team, run three times on one evening (44 of 44 in the last two).
- **The job chain after a profile change is young.** It was run once on
  Techinova (cards rebuilt 7.5 s after a priority switch, 27 s after a text
  edit). Each hop is its own job, so on a busy evening the new order takes as
  long as an embedding, a ranking and a judge run in the queue.
- **The Swedish interface is partial**: some screens are still English only
  (see `messages/README.md`). Quotes stay in the page's language.
- **The testbed map is a sketch at town level**, from the town and
  coordinates in `data/testbeds.seed.json`; a new testbed needs them there to
  get a pin.
- **No member email list**: the digest goes to one named address per send,
  and without a verified Resend domain only to the account owner.
- **`BSP_CONTACT` is a placeholder** in `lib/copilot/policy.ts`.
- **Scheduled runs not yet seen on the deployed site**: `main` is behind
  `dev` and the crons have never run on Netlify.
- **Copilot tokens are not recorded**, so the Copilot's cost per turn is only
  known as a number of calls.
- **Connections**: the stored pairs come from each member's nearest
  neighbours, mostly the same kind of company, and borderline pairs come and
  go between runs. The rework for the new model is in progress.
- **Privacy tests are stored by hand.** The Trust report's privacy row
  (17 of 17) was stored by hand; no script writes it.

## Next steps

1. Measure: the team's hand-check of the gold profiles, then `npm run eval`;
   the staff session (`npm run session:sheets`); the timed test (confirm the
   draft answer key first).
2. After the second re-judge: fill in the "TO FILL" block, and look at the
   judge's keep and reject line with staff.
3. Measure Claude: run `npm run eval` (red team included) on Claude, decide
   whether to re-profile every member on it, and re-run
   `npm run injection:demo` and the two Scout pre-run briefs with it.
4. Show one full Scout brief built from a live funder search; try Tavily or
   Brave once a key is set.
5. Translate the screens still in English (`messages/README.md`).
6. Record the Copilot's tokens per turn, so `npm run cost` can show them.
7. Get BSP's real staff contact for `BSP_CONTACT`, a member email list and a
   verified Resend domain, then schedule the digest.
8. Follow `docs/operations/deploy-checklist.md`: merge `dev` to `main` only when the
   project owner says so, re-sync Inngest, and watch the first scheduled
   runs.
9. Open the left-out RISE testbed pages by hand. Later: a location column for
   testbeds instead of the coordinates in the seed file.
