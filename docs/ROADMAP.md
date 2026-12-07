# Roadmap

Work that is planned and open to contributors. Each item is meant to become one
GitHub issue, sized to finish inside a week. Complexity uses the Drips Wave
scale: **Trivial**, **Medium**, **High**.

Every item needs tests and must keep the contract rules in
[CONTRIBUTING.md](../CONTRIBUTING.md).

## Milestone 2: make the contract safe to deploy

| # | Item | Complexity | Done when |
|---|---|---|---|
| 1 | **Per-subscription spending caps.** `create` calls `approve`, which replaces any earlier allowance from the same subscriber for the same token, so two subscriptions overwrite each other's cap. Track a `remaining` cap on each subscription and make the token allowance cover the sum. | High | Two subscriptions from one subscriber in one token each stop at their own cap; test covers it. |
| 2 | **Handle a failed pull.** Use `try_transfer_from` in `charge`; on failure return a new `PaymentFailed` error and emit a `failed` event instead of trapping with the token's error. | Medium | Exhausted allowance, expired allowance and short balance each return `PaymentFailed`; subscription state is unchanged. |
| 3 | **Extend the instance TTL on `charge`.** Today only `create` extends it, so a contract with no new subscriptions for 30 days can be archived. | Trivial | Test advances the ledger past the threshold between charges and the instance TTL is extended. |
| 4 | **Storage lifetime for long periods.** A subscription entry is extended 30 days per write, which is shorter than a quarterly or yearly period. Extend relative to `period_secs`, and add a public `bump(id)`. | Medium | A yearly subscription is still live at its second charge in a test. |
| 5 | **Validate `create` inputs.** Reject `merchant == subscriber`, and a `first_charge_at` earlier than the current ledger time. | Trivial | New error variants, tests for both. |
| 6 | **Checked schedule arithmetic.** `(elapsed + 1) * period_secs` panics on overflow for extreme periods. Return an error instead. | Trivial | Test with `period_secs = u64::MAX` returns an error, not a panic. |
| 7 | **Typed events.** Replace `env.events().publish` tuples with `#[contractevent]` structs so indexers get named fields. | Medium | Events appear in the contract spec; tests assert on them. |

## Milestone 3: usable by wallets and merchants

| # | Item | Complexity | Done when |
|---|---|---|---|
| 8 | **Pause and resume.** Subscriber can pause; paused periods are not charged and not owed later. | Medium | Tests for pause, resume, and charge-while-paused. |
| 9 | **List subscriptions by subscriber and by merchant.** Paginated on-chain index. | Medium | `list_by_subscriber(addr, start, limit)` and the merchant equivalent, with tests for pagination and cancelled entries. |
| 10 | **Change the amount with subscriber consent.** Merchant proposes, subscriber accepts; never applies silently. | High | Old amount charged until accepted; tests for propose, accept, reject. |
| 11 | **Testnet deployment.** Script that builds, deploys and runs one create → charge → cancel cycle on testnet; contract id recorded in the README. | Medium | Script runs from a clean checkout; README has the id and explorer link. |
| 12 | **Property tests for the schedule.** For random periods and arrival times: one payment per call, `next_charge_at` always in the future, never more than one payment per period. | Medium | Property test in CI. |

## Milestone 4: around the contract

| # | Item | Complexity | Done when |
|---|---|---|---|
| 13 | **Keeper bot.** Off-chain service that reads `created`/`charged` events and calls `charge` when due. | High | Runs against testnet, documented, with retry and a dry-run mode. |
| 14 | **TypeScript bindings and example.** Generated client plus a minimal page: subscribe, view, cancel with Freighter. | High | Example works against the testnet deployment. |
| 15 | **Integration guide.** How a merchant app adds subscriptions: flows, events to index, failure cases. | Medium | `docs/INTEGRATION.md` reviewed against the deployed contract. |

## Not planned

- Holding subscriber funds in the contract (escrow). The design is allowance-only.
- Back-charging missed periods.
