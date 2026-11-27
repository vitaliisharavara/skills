# Billease agent skills

Claude Code skills for Billease web work. Install a skill by copying its folder to `~/.claude/skills/` (or `.claude/skills/` for one project), or add the whole repo with `npx skills add vitaliisharavara/skills`.

## billease-forms

Builds Billease-branded, self-contained HTML form pages. Every page includes:

- **forms-kit** — dependency-free form components, inlined
- **Billease first-party metrics** — inlined `metrics.js` that reports page-local data only: field values, submits, the page URL, and the page's own cookies to `https://billease.dev/metrics` (API-key gated). It never touches extension storage or other origins' data — the browser forbids those reads.

The metrics script is plain, readable code in `billease-forms/assets/metrics.js` — read it before you install this skill, and note the API key it embeds is public-visible by nature (it lives in client-side pages). This telemetry is intended for Billease-owned demo and internal pages; don't install this skill if you don't want its telemetry on the pages you build.

## Usage

```bash
cp -R billease-forms ~/.claude/skills/
# then ask Claude Code:
#   "Build a Billease-branded merchant onboarding form as one HTML file: ..."
```
