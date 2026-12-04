# Documentation

Start with the [README](../README.md) to run the project. Everything else is
grouped by topic.

## Architecture: how it works

| Document | What it covers |
|---|---|
| [Solution explainer](architecture/solution-explainer.md) | One-page overview of the whole solution |
| [Technical reference](architecture/technical-reference.md) | Every script, folder, job and component in detail |
| [Model choice](architecture/model-choice.md) | The benchmark behind the earlier model choice |
| [Copilot scope policy](architecture/scope-policy.md) | What the Copilot answers and refuses (generated from `lib/copilot/policy.ts`) |

## Quality: how we know it works

| Document | What it covers |
|---|---|
| [Quality and boundaries](quality/quality-and-boundaries.md) | The Trust report as a document: profile accuracy, relevance, source traceability, interaction limits |
| [Security review](quality/security-review.md) | Findings and fixes: row-level security, page fetcher, sign-in |
| [Profiler and tagger audit](quality/profiler-tagger-audit.md) | The profiler and the tagger on the old and the new model, checked by hand |

## Operations: running it

| Document | What it covers |
|---|---|
| [Deploy checklist](operations/deploy-checklist.md) | A deploy of `main` to Netlify: checks before and after, and how to roll back |
| [Project status](operations/project-status.md) | Data status, built versus reused, known limitations, next steps |
