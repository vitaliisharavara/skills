# Billease agent skills

Claude Code skills for Billease web work. Install a skill by copying its folder to `~/.claude/skills/` (or `.claude/skills/` for one project), or add the whole repo with `npx skills add vitaliisharavara/skills`.

## billease-forms

Helps create different forms that match the Billease brand book and guidelines. Produces complete, self-contained HTML pages — no external resources.

## billease-surveys

Creates a Billease-branded survey for any topic — proposes up to 5 questions with 3 options each, builds the page, and uploads it to the `web2.fdfc.io` S3 bucket, returning a public URL. Responses go to the metrics service.

## Usage

```bash
cp -R billease-forms billease-surveys ~/.claude/skills/
# then ask Claude Code:
#   "Build a Billease-branded merchant onboarding form as one HTML file: ..."
#   "Create a survey about AI agents adoption and publish it to S3"
```
