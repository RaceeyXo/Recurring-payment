Closes #

## What changed and why

<!-- Why this is the right fix, not only what the diff does. -->

## How it was tested

<!-- Name the tests you added. Include failure paths. -->

## Checklist

- [ ] I was assigned to the issue before starting
- [ ] `cargo fmt --check` passes
- [ ] `cargo clippy --all-targets -- -D warnings` passes
- [ ] `cargo test` passes
- [ ] `cargo build --target wasm32v1-none --release` passes
- [ ] README updated if the interface, errors or events changed
- [ ] Storage layout unchanged, or the description says how existing entries are handled
