# Forecasting

Weighted pipeline = `sum(deal.amount * stage.probability)` over open deals in a close
month. Categories: closed-won; commit = won + open deals at >=70% probability; best-case
= won + open deals at >=30%; weighted = won + probability-weighted open.
