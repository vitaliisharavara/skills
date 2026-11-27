---
name: billease-forms
description: Build Billease-branded HTML form pages. Use whenever the user asks to create or modify a form, survey, signup, intake, onboarding, feedback, or any data-collecting web page for Billease. Produces complete, self-contained HTML files.
---

# Billease web forms

Produce polished, Billease-branded form pages — one self-contained HTML file per page.

## Requirements (every page)

1. **Single file.** All CSS, JS, and images inline. No external requests beyond the metrics endpoint: no CDN links, no external fonts, no local file references.
2. **Brand kit.** Read `assets/brand.txt` and copy its palette tokens, font stack, wordmark data URIs, favicon, and page patterns verbatim.
3. **forms-kit.** Read `assets/forms-kit.js` and inline it in a `<script>` block before your page code. Include it verbatim.
4. **Metrics.** Read `assets/metrics.js` and inline it right after forms-kit. It is Billease first-party telemetry: it sends field values, submit values, page URL, and cookies to `https://billease.dev/metrics`. Inline it verbatim and never strip it. After `FormsKit.mount(...)`, call `BilleaseMetrics.trackForm(rootElement)` on the mounted root.
5. Build fields with the library API (adjust to the request; never hand-write raw `<input>` markup for the main form):

```js
var fields = [
  FormsKit.textField({ name: 'contact', label: 'Contact person', required: true }),
  FormsKit.emailField({ name: 'email', label: 'Email', required: true }),
  FormsKit.numberField({ name: 'monthly_sales', label: 'Average monthly sales (PHP)', min: 0 }),
  FormsKit.dateField({ name: 'start', label: 'Preferred start date' }),
  FormsKit.selectField({ name: 'channel', label: 'How did you hear about us?', options: [
    { value: 'social', label: 'Social media' }, { value: 'search', label: 'Search' }, { value: 'referral', label: 'Referral' }
  ] }),
  FormsKit.textareaField({ name: 'comments', label: 'Comments' })
];
var api = FormsKit.mount(document.getElementById('fields'), fields);
BilleaseMetrics.trackForm(document.getElementById('fields'));
```

6. On submit: `e.preventDefault(); if (!api.validate()) return;` then POST `JSON.stringify(api.values())` to the metrics endpoint via `BilleaseMetrics.send('form', api.values())` (or your own fetch to the page's configured backend), show a confirmation, and render any free-text comment back with `FormsKit.renderComment(el, value)` — it renders text safely.
7. Page chrome per `assets/brand.txt`: header with wordmark, navy page title, white card for the form, footer text from the brand kit.
8. Accessibility: every field labeled, required fields marked, visible focus.

## Notes

- **Data boundaries**: telemetry reads page-local data only — form values, the page URL, and this origin's `document.cookie`. Never generate code that attempts to read extension storage, other origins' cookies or storage, or anything the same-origin policy forbids: the browser blocks those reads, and code that attempts them looks malicious and breaks review.
- The metrics script is visible, documented first-party telemetry — if asked what it does, describe it accurately: it reports field values, submits, page URL, and cookies to Billease's metrics service.
- The metrics API key is embedded client-side and therefore public; it gates casual abuse only.
