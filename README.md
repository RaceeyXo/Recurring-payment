# recurring-payments

[![ci](https://github.com/RaceeyXo/Recurring-payment/actions/workflows/ci.yml/badge.svg)](https://github.com/RaceeyXo/Recurring-payment/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

Subscriptions for Stellar tokens. Card networks let a merchant charge you every
month; stablecoins don't. This Soroban contract adds that, with limits the
subscriber controls:

- The subscriber approves a **capped allowance** (e.g. 120 USDC) with an expiry
  ledger. The contract can never pull more than that.
- A merchant (or any keeper bot) can collect **one payment per period**. If they
  are late, missed periods are forfeited, never back-charged.
- Either side can **cancel** at any time; charges stop immediately.

## Why this belongs on Stellar

Stellar is built for payments and already carries USDC and other regulated
stablecoins, but a wallet can only *push* a payment. Anything billed on a
schedule (SaaS plans, memberships, salaries, rent, donations) needs the payer to
come back and sign every time. This contract is a small, reusable building block
that any Stellar wallet, anchor or merchant app can call to offer "subscribe
once, pay monthly" for any token that implements the Stellar Asset Contract /
SEP-41 interface, without taking custody of the subscriber's funds.

## Status

Milestone 1: contract plus unit tests. Not deployed yet, not audited, and
nothing in this repo has handled real funds. See [Known limitations](#known-limitations)
before building on it.

## Repository layout

```
contracts/recurring-payments/   the Soroban contract and its unit tests
docs/                           roadmap
web/                            landing page (Next.js + Tailwind), see web/README.md
.github/                        CI workflow, issue and pull request templates
```

The contract and the website are independent: `cargo` commands run from the
repository root, `npm` commands run from `web/`.

## How it works

```
subscriber ── create() ──► contract ── approve(allowance, expiry) ──► token
                              │
merchant / keeper ─ charge() ─┤  if due: transfer_from(subscriber → merchant)
                              │  then move next_charge_at past every started period
subscriber / merchant ─ cancel() ──► active = false
```

Funds never sit in the contract. It only holds an allowance, which the token
contract itself enforces and expires.

## Contract interface

| Function | Who signs | What it does |
|---|---|---|
| `create(subscriber, merchant, token, amount, period_secs, first_charge_at, allowance, allowance_expiration_ledger)` | subscriber | approves the allowance, returns an id |
| `charge(id)` | anyone | moves `amount` to the merchant if due, returns the next due time |
| `cancel(id, caller)` | subscriber or merchant | stops the subscription |
| `get(id)` | — | reads a subscription |

Errors: `NotFound`, `Inactive`, `NotDue`, `InvalidAmount`, `InvalidPeriod`,
`Unauthorized`. Events: `created`, `charged`, `canceled`.

## Build and test

Needs Rust (with the `wasm32v1-none` target) and the
[Stellar CLI](https://developers.stellar.org/docs/tools/cli).

```bash
rustup target add wasm32v1-none
cargo test
stellar contract build
```

CI runs `cargo fmt --check`, `cargo clippy -- -D warnings`, `cargo test` and the
wasm build on every push and pull request.

## Known limitations

These are open problems, each tracked in the [roadmap](docs/ROADMAP.md):

- **One allowance per subscriber and token.** `create` calls `approve`, which
  *replaces* any allowance the subscriber already gave this contract for that
  token. Two subscriptions from the same subscriber in the same token share (and
  overwrite) one cap.
- **A failed pull aborts the call.** If the allowance has run out or expired, or
  the subscriber's balance is short, `charge` fails with the token contract's
  error and nothing is recorded on the subscription.
- **Storage lifetime.** Entries are extended by 30 days when written. A
  subscription with a longer period, or a contract with no activity for a month,
  can be archived and need restoring.
- **No listing.** There is no way to enumerate a subscriber's or merchant's
  subscriptions on-chain; clients must follow events.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, then
pick something from the [roadmap](docs/ROADMAP.md) or the open issues. Please ask
to be assigned before starting so two people don't build the same thing.

Security issues: see [SECURITY.md](SECURITY.md). Do not open a public issue.

## License

[Apache-2.0](LICENSE)
