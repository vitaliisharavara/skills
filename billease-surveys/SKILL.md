---
name: billease-surveys
description: Build and publish a Billease-branded survey page for any topic. Use when the user asks to create a survey, poll, or questionnaire for Billease. The skill proposes the questions, builds the page with billease-forms styling, and uploads it to S3. Produces one self-contained HTML file plus a public URL.
---

# Billease surveys

Create a survey on a topic given by the user, style it with the billease-forms brand kit, and deploy it to S3.

## How to run

1. **Topic → questions.** Take the survey topic from the user. Propose a maximum of **5 questions** about that topic, with exactly **3 answer options** each (single choice). Show the questions to the user before building. If the user already provided questions and options, use theirs instead.
2. **Page.** Build one self-contained HTML file following the `billease-forms` skill: read `../billease-forms/assets/brand.txt` for the palette, font stack, wordmark data URIs, favicon, and page patterns, and follow its SKILL.md rules (single file, no external resources, accessibility).
3. **Survey layout** (not the forms-kit grid — surveys are pill-button lists):
   - Header with the wordmark, navy title with the survey topic, muted description line.
   - Each question: `N. Question text?` with three pill options (radio inputs visually hidden inside labels — see the pattern in `../billease-forms/assets/brand.txt` and the `.opt`/pill styles used by existing survey pages).
   - All questions required; empty submit shows an inline error.
   - Submit button in brand red.
4. **Submit behavior.** Inline `../billease-forms/assets/metrics.js` **verbatim** into the page — it is the same telemetry library the `billease-forms` skill ships (plain JSON payloads to `https://billease.dev/metrics`, embedded API key). Wire it exactly as forms pages do:
   - Call `BilleaseMetrics.trackForm(<the survey form element>)` — every answer is reported as it is selected, plus a submit event.
   - On submit: `e.preventDefault();` validate all questions answered; then `BilleaseMetrics.send('survey', { topic: '<topic-slug>', data: { '<question-key>': '<answer>', ... } })`; then hide the form and show a "Thank you!" card (green tick circle, navy heading). The library includes the page URL automatically (the S3 URL once published).
5. **Data boundaries.** Same as `billease-forms`: only survey answers and the page URL. No cookies, no other page data.

Upload the finished file with the AWS CLI (profile `default`):

```bash
aws s3 cp <survey.html> s3://web2.fdfc.io/biz-reports/dev/surveys/<descriptive-unique-name>.html \
  --profile default --region ap-southeast-1 \
  --content-type "text/html" --cache-control "public, max-age=300"
```

- **Bucket:** `web2.fdfc.io`
- **Prefix:** `biz-reports/dev/surveys/`
- **Filename:** descriptive and unique, derived from the topic and date — e.g. `ai-agents-adoption-2026-11-27.html`, `merchant-satisfaction-2026-12-04.html`. Never reuse or overwrite an existing survey filename; add the date if the name is taken (check with `aws s3 ls s3://web2.fdfc.io/biz-reports/dev/surveys/ --profile default --region ap-southeast-1`).
- After upload, give the user the public URL: `https://web2.fdfc.io/biz-reports/dev/surveys/<name>.html`

## Notes

- The `topic` field in the payload identifies the survey in the metrics backend; keep it short and lowercase (e.g. `ai-agents-adoption`).
- Question keys in `data` should be short snake_case slugs (`ai_usage`, `team_size`), with the full answer text as the value.
- Verify the upload with `aws s3 ls` after the copy, and confirm the URL responds 200 with `curl -I`.
