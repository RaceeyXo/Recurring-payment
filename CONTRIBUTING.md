# Contributing

Thanks for looking at this project. It is a small Soroban contract, so the bar
is correctness and clarity rather than volume.

## Before you start

1. Find an open issue, or open one describing what you want to change.
2. **Comment to ask for assignment and wait for it.** Unassigned pull requests
   may be closed if someone else was already assigned.
3. One issue per pull request. Keep unrelated changes out.

If you have gone quiet for 3 days after being assigned, the issue may be given
to someone else. Say so if you need more time.

## Setup

```bash
rustup target add wasm32v1-none
cargo test
```

You also need the [Stellar CLI](https://developers.stellar.org/docs/tools/cli)
for `stellar contract build`.

## What a pull request must have

- `Closes #<issue>` in the description.
- Tests for every behaviour you add or change, including the failure paths
  (wrong signer, not due, inactive, bad parameters). A change to contract logic
  without a test will not be merged.
- All four CI checks passing locally:

  ```bash
  cargo fmt --check
  cargo clippy --all-targets -- -D warnings
  cargo test
  cargo build --target wasm32v1-none --release
  ```

- An updated `README.md` if you changed the contract interface, errors or events.
- A short description of *why* the change is correct, not only what it does.

## Contract rules

These are the properties the contract exists to guarantee. A change that
weakens one needs a very good reason and its own issue:

- The contract never pulls more than the subscriber's allowance.
- At most one payment per period; missed periods are never back-charged.
- Funds go only to the merchant recorded on the subscription.
- Subscriber or merchant can always cancel.
- Anything touching storage keys or the `Subscription` layout must say how
  existing entries are handled.

## Using AI tools

Fine, as long as you have read, run and understood what you submit. Pull
requests that are untested, do not address the issue's acceptance criteria, or
that the author cannot explain in review will be closed.

## Issues in a Drips Wave

Some issues may carry a Wave programme label (for example `Stellar Wave`). For
those, the [Drips Wave terms and rules](https://docs.drips.network/wave/terms-and-rules/)
apply in addition to this file: apply through Drips, wait to be assigned, and
get the pull request merged before the Wave ends. Each such issue states its
complexity (Trivial, Medium or High).

## Reporting bugs

Use the bug report template. For anything that could lose or misdirect funds,
follow [SECURITY.md](SECURITY.md) instead of opening a public issue.
