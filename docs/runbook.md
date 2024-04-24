# Runbook

## The forecast looks off
Weighted pipeline depends on stage `probability`. Verify each stage's probability and
that deals carry the right `close_month`; `categories()` reproduces the maths.

## A lead did not auto-qualify
`scoreLead` needs company_size, budget_cents and engagement; only A/B grades qualify.
