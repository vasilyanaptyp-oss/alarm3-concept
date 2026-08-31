# Security audit

## Trust boundaries

| Actor | Trusted | Controls | Source |
|---|---:|---|---|
| Visitor | No | Demo-form values, focus and navigation actions | `index.html` form and controls |
| Site author | Yes | Static copy, official asset files, verified external URLs | Repository source |

## Inventory

| ID | Location | Class | Consumes |
|---|---|---|---|
| S1 | `app.js:20` | Timer callback | Fixed internal callback that focuses the first menu link |
| S2 | `app.js:38` | Timer callback | Fixed internal callback that hides the closed menu |
| S3 | `index.html:287,300-302` | External navigation | Fixed official Waze, WhatsApp, and Facebook URLs |

## Findings

_None._

## Ruled out

- **S1, S2** (step 1): callbacks are function references defined in the bundle; no visitor-controlled code or string reaches execution.
- **S3** (step 1): URLs are fixed author-controlled values; every new-tab link uses `rel="noopener noreferrer"`.

Additional checks found no `eval`, `new Function`, HTML injection sink, dynamic network request, browser storage, exposed secret, or form submission path in the deployed runtime.

