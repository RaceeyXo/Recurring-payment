# recurring-payments

Subscriptions for Stellar tokens. Card networks let a merchant charge you every
month; stablecoins don't. This Soroban contract adds that, with limits the
subscriber controls:

- The subscriber approves a **capped allowance** (e.g. 120 USDC) with an expiry
  ledger. The contract can never pull more than that.
- A merchant (or any keeper bot) can collect **one payment per period**. If they
  are late, missed periods are forfeited, never back-charged.
- Either side can **cancel** at any time; charges stop immediately.

## Status

Milestone 1: contract plus unit tests. Not deployed yet, not audited, and
nothing in this repo has handled real funds.

## Contract interface

| Function | Who signs | What it does |
|---|---|---|
| `create(subscriber, merchant, token, amount, period_secs, first_charge_at, allowance, allowance_expiration_ledger)` | subscriber | approves the allowance, returns an id |
| `charge(id)` | anyone | moves `amount` to the merchant if due, returns the next due time |
| `cancel(id, caller)` | subscriber or merchant | stops the subscription |
| `get(id)` | — | reads a subscription |

## Build and test

Needs Rust and the [Stellar CLI](https://developers.stellar.org/docs/tools/cli).

```bash
cargo test
stellar contract build
```

## License

Apache-2.0
