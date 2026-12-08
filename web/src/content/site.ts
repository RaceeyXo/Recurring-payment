// All copy, links and tuning for the site live here.
// "Interval" is a placeholder product name: change `brand.name` to rename the site.
// Every factual claim below comes from the recurring-payments contract README and roadmap.

const repo = "https://github.com/RaceeyXo/Recurring-payment";

export const brand = {
  name: "Interval",
  tagline: "Subscriptions for Stellar tokens",
  repo,
};

export const links = {
  repo,
  readme: `${repo}#readme`,
  contract: `${repo}/tree/main/contracts/recurring-payments`,
  roadmap: `${repo}/blob/main/docs/ROADMAP.md`,
  contributing: `${repo}/blob/main/CONTRIBUTING.md`,
  security: `${repo}/blob/main/SECURITY.md`,
  issues: `${repo}/issues`,
  license: `${repo}/blob/main/LICENSE`,
  soroban: "https://developers.stellar.org/docs/build/smart-contracts/overview",
  stellarCli: "https://developers.stellar.org/docs/tools/cli",
};

export const announcement = {
  text: "Milestone 1 is contract plus unit tests. Not deployed, not audited.",
  cta: "see the roadmap",
  href: links.roadmap,
};

export const nav = {
  items: [
    { label: "How it works", href: "#how" },
    { label: "Interface", href: "#interface" },
    { label: "Limits", href: "#limits" },
    { label: "Roadmap", href: "#roadmap" },
  ],
  menu: {
    label: "Docs",
    items: [
      { label: "README", note: "Overview and build steps", href: links.readme },
      { label: "Contributing", note: "Rules for pull requests", href: links.contributing },
      { label: "Security", note: "Report a vulnerability privately", href: links.security },
      { label: "Licence", note: "Apache-2.0", href: links.license },
    ],
  },
};

export const hero = {
  title: ["Subscribe once.", "Pay on schedule."],
  lede: "A Soroban contract that lets a merchant collect one payment per period, inside a cap the subscriber sets.",
  primary: { label: "Read the contract", href: links.contract },
  secondary: { label: "Roadmap", href: links.roadmap },
  note: "Wallets on Stellar can only push a payment. This adds the pull.",
  badge: { tag: "NEW", text: "Milestone 1: contract and unit tests", href: links.readme },
};

export const values = [
  {
    icon: "cap",
    title: "Capped allowance",
    body: "The subscriber approves a fixed amount with an expiry ledger. The contract can never pull more than that.",
  },
  {
    icon: "clock",
    title: "One payment per period",
    body: "A merchant or any keeper can collect once per period. Missed periods are forfeited, never back-charged.",
  },
  {
    icon: "stop",
    title: "Cancel any time",
    body: "Subscriber or merchant can cancel. Charges stop immediately.",
  },
] as const;

export const intro = {
  title: "A small contract with strict limits",
  lede: "For any token that implements the Stellar Asset Contract interface.",
  primary: { label: "Start building", href: links.readme },
  secondary: { label: "Developer docs", href: links.soroban },
};

export const showcase = [
  {
    key: "subscriber",
    tone: "rose",
    name: "SUBSCRIBER",
    meta: "SIGNS ONCE",
    body: "Approves an allowance and an expiry, then never has to come back to sign.",
    cta: { label: "See create()", href: "#interface" },
  },
  {
    key: "merchant",
    tone: "iris",
    name: "MERCHANT",
    meta: "COLLECTS ON SCHEDULE",
    body: "Calls charge when a period is due. Funds go only to the merchant on the subscription.",
    cta: { label: "See charge()", href: "#interface" },
  },
] as const;

export const useCases = {
  title: "Anything billed on a schedule",
  lede: "One building block for wallets, anchors and merchant apps.",
  items: [
    { icon: "grid", tone: "blue", title: "SaaS plans", body: "Monthly or yearly seats, charged in a stablecoin." },
    { icon: "people", tone: "green", title: "Memberships", body: "Clubs, communities and gated content." },
    { icon: "wallet", tone: "peach", title: "Salaries", body: "Regular payouts that the payer approves once." },
    { icon: "home", tone: "violet", title: "Rent", body: "The same amount, the same day, every month." },
    { icon: "heart", tone: "rose", title: "Donations", body: "Recurring support with a cap the donor controls." },
  ],
} as const;

export const pill = { lead: "Built on", name: "Stellar Soroban", href: links.soroban };

export const stats = {
  title: "Limits you can count.",
  lede: "The numbers below are rules in the contract, not marketing.",
  items: [
    { icon: "clock", value: 1, suffix: "", label: "payment per period, at most" },
    { icon: "vault", value: 0, suffix: "", label: "funds held by the contract" },
    { icon: "code", value: 4, suffix: "", label: "public functions" },
  ],
} as const;

export const featureSubscriber = {
  tag: "Subscriber",
  title: ["Approve a cap,", "not a blank", "cheque"],
  lede: "You choose the total and when it expires. The token contract enforces both.",
  cards: [
    {
      title: "The allowance is the ceiling",
      body: "Approve 120 USDC and the contract can move 120 USDC, however many times charge is called.",
    },
    {
      title: "It expires on its own",
      body: "The allowance carries an expiry ledger. After that the token refuses every pull.",
    },
  ],
};

export const band = {
  title: "Funds never sit in the contract",
  body: "It holds an allowance, not a balance. Tokens move straight from subscriber to merchant.",
};

export const marquee = [
  "create()",
  "charge()",
  "cancel()",
  "get()",
  "NotFound",
  "Inactive",
  "NotDue",
  "InvalidAmount",
  "InvalidPeriod",
  "Unauthorized",
  "created",
  "charged",
  "canceled",
];

export const featureMerchant = {
  tag: "Merchant",
  title: ["Collect once", "per period"],
  lede: "When a period is due, charge moves the amount and pushes the next due time past every period that has started.",
  cards: [
    {
      title: "Late is not owed",
      body: "If you collect late, the periods you missed are forfeited. Nothing is back-charged.",
    },
  ],
};

export const calls = {
  title: "Three calls and a read",
  items: [
    {
      icon: "plus",
      tone: "peach",
      title: "create",
      body: "The subscriber signs. The allowance is approved and an id comes back.",
      cta: { label: "Signed by subscriber", href: "#interface" },
    },
    {
      icon: "arrows",
      tone: "green",
      title: "charge",
      body: "Anyone can call it. If due, the amount moves to the merchant.",
      cta: { label: "Signed by anyone", href: "#interface" },
    },
    {
      icon: "stop",
      tone: "blue",
      title: "cancel",
      body: "Subscriber or merchant signs. The subscription goes inactive.",
      cta: { label: "Signed by either side", href: "#interface" },
    },
  ],
} as const;

export const tiles = {
  title: ["Four guarantees.", "Each one has a test."],
  items: [
    { icon: "cap", tone: "peach", strong: "Capped.", body: "Never pulls more than the allowance." },
    { icon: "clock", tone: "rose", strong: "Scheduled.", body: "At most one payment per period." },
    { icon: "vault", tone: "blue", strong: "Non-custodial.", body: "Funds go only to the merchant on record." },
    { icon: "stop", tone: "green", strong: "Cancellable.", body: "Either side can always stop it." },
  ],
} as const;

export const orbit = {
  title: "One allowance, enforced by the token",
  lede: "The contract sits between a signature and a transfer. The token does the rest.",
  cta: { label: "How it works", href: links.readme },
  center: "contract",
  nodes: [
    { icon: "plus", label: "create" },
    { icon: "check", label: "approve" },
    { icon: "arrows", label: "charge" },
    { icon: "coin", label: "transfer_from" },
    { icon: "stop", label: "cancel" },
    { icon: "search", label: "get" },
  ],
} as const;

export const columns = {
  title: ["Small on purpose.", "Easy to reason about."],
  items: [
    { icon: "coin", strong: "Any SEP-41 token.", body: "Works with tokens that implement the Stellar Asset Contract interface." },
    { icon: "check", strong: "Keeper friendly.", body: "charge needs no signature, so a bot can call it when due." },
    { icon: "grid", strong: "Events for indexers.", body: "created, charged and canceled are published for clients to follow." },
  ],
} as const;

export const bento = {
  title: ["Read it in an afternoon.", "Test it in a minute."],
  docs: { strong: "Plain docs.", body: "README, contributing rules, security policy and a sized roadmap.", cta: { label: "Open README", href: links.readme } },
  code: {
    strong: "Build and test.",
    body: "Rust with the wasm32v1-none target, plus the Stellar CLI.",
    cta: { label: "Stellar CLI", href: links.stellarCli },
    lines: ["rustup target add wasm32v1-none", "cargo test", "stellar contract build"],
  },
};

export const contractInterface = {
  title: ["The whole interface.", "Nothing hidden."],
  items: [
    { icon: "plus", strong: "create.", body: "Subscriber signs. Approves the allowance and returns an id." },
    { icon: "arrows", strong: "charge.", body: "Anyone calls. Moves the amount if due and returns the next due time." },
    { icon: "stop", strong: "cancel.", body: "Subscriber or merchant signs. Stops the subscription." },
    { icon: "search", strong: "get.", body: "Reads a subscription by id." },
    { icon: "alert", strong: "Errors.", body: "NotFound, Inactive, NotDue, InvalidAmount, InvalidPeriod, Unauthorized." },
  ],
  more: { strong: "Read the source.", body: "One contract crate with its unit tests beside it.", href: links.contract },
} as const;

export const keeper = {
  tag: "Keepers",
  title: ["Anyone can", "call charge"],
  lede: "charge takes no signature. A keeper bot that watches events and calls it when due is planned for Milestone 4. It does not exist yet.",
  cta: { label: "See Milestone 4", href: links.roadmap },
};

export const limits = {
  title: "Known limitations",
  lede: "Open problems, each tracked on the roadmap. Read these before building on it.",
  items: [
    {
      q: "Can one subscriber hold two subscriptions in the same token?",
      a: "Not safely yet. create calls approve, which replaces any allowance the subscriber already gave this contract for that token, so two subscriptions share and overwrite one cap. Per-subscription caps are roadmap item 1.",
    },
    {
      q: "What happens when a pull fails?",
      a: "The call aborts. If the allowance has run out or expired, or the balance is short, charge fails with the token contract's error and nothing is recorded on the subscription. Roadmap item 2 adds a PaymentFailed error and a failed event.",
    },
    {
      q: "How long does a subscription stay in storage?",
      a: "Entries are extended by 30 days when written. A subscription with a longer period, or a contract with no activity for a month, can be archived and need restoring.",
    },
    {
      q: "Can I list a subscriber's or merchant's subscriptions?",
      a: "Not on-chain. There is no enumeration, so clients must follow the created, charged and canceled events. A paginated index is roadmap item 9.",
    },
    {
      q: "Is it deployed or audited?",
      a: "No. It has not been deployed, has not been audited, and nothing in the repository has handled real funds.",
    },
  ],
};

export const roadmap = {
  title: "What comes next",
  cta: { label: "View roadmap", href: links.roadmap },
  items: [
    {
      tag: "Milestone 2",
      title: "Make the contract safe to deploy",
      body: "Per-subscription caps, a handled failed pull, storage lifetime for long periods, input validation, checked arithmetic and typed events.",
      count: "7 items",
      tone: "peach",
    },
    {
      tag: "Milestone 3",
      title: "Usable by wallets and merchants",
      body: "Pause and resume, listing by subscriber and merchant, amount changes with consent, a testnet deployment and property tests.",
      count: "5 items",
      tone: "green",
    },
    {
      tag: "Milestone 4",
      title: "Around the contract",
      body: "A keeper bot, TypeScript bindings with an example page, and an integration guide for merchant apps.",
      count: "3 items",
      tone: "violet",
    },
  ],
} as const;

export const finale = {
  title: "Bill on schedule",
  lede: "Open source under Apache-2.0. Contributions are welcome.",
  primary: { label: "Read the contract", href: links.contract },
  secondary: { label: "Contribute", href: links.contributing },
};

export const footer = {
  columns: [
    {
      title: "Contract",
      items: [
        { label: "How it works", href: "#how" },
        { label: "Interface", href: "#interface" },
        { label: "Known limitations", href: "#limits" },
        { label: "Source", href: links.contract, external: true },
      ],
    },
    {
      title: "Project",
      items: [
        { label: "Roadmap", href: links.roadmap, external: true },
        { label: "Issues", href: links.issues, external: true },
        { label: "Contributing", href: links.contributing, external: true },
      ],
    },
    {
      title: "Trust",
      items: [
        { label: "Security policy", href: links.security, external: true },
        { label: "Licence", href: links.license, external: true },
      ],
    },
    {
      title: "Stellar",
      items: [
        { label: "Soroban docs", href: links.soroban, external: true },
        { label: "Stellar CLI", href: links.stellarCli, external: true },
      ],
    },
  ],
  legal:
    "This contract is unaudited and has not been deployed. Nothing in the repository has handled real funds. Figures shown inside the interface mock-ups are examples, not live data.",
};

export const notice = {
  text: "Unaudited and not deployed. Read the known limitations before building on this.",
  accept: "Got it",
  more: { label: "Limitations", href: "#limits" },
};
