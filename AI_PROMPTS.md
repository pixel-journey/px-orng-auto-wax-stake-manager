# AI handoff — auto WAX stake manager

## Agent tooling

```bash
git clone https://github.com/wharfkit/skill.git ~/.claude/skills/wharfkit
```

| Source | Role |
| --- | --- |
| [wax-orng](https://github.com/worldwide-asset-exchange/wax-orng) | Stake-for-credits |
| [credit bucket](https://github.com/pixel-journey/px-orng-credit-bucket-monitor) | Free then paid |
| [pay-per-use](https://github.com/pixel-journey/px-orng-pay-per-use-topup-vault) | Top-up before stake |
| [powerup sponsor](https://github.com/pixel-journey/px-cpu-eosio-powerup-sponsor-pool) | Different system action |

## Non-negotiables

1. Funding order for one call: free → paid → top-up → **stake** (this lab).
2. Do not charge all paths. Stake is **last**.
3. Stake is **not** CPU powerup and **not** a Pixal proof.
4. This repository does not call `orng.wax` or `eosio::powerup`.
5. Does not stake WAX on-chain in the pure plan — educational self-stake plan only.
6. `orng.wax` stake-for-credits is WAX-only.

## Prompt seeds

- "Free and paid empty — is stake the next step after top-up?"
- "Contrast with powerup sponsor pool gates."
- "Refuse opening a job before the funding gate passes."
- "Port the *order* idea without inventing orng.wax on EOS."

## Do not

- Stake before free/paid/top-up when those still cover the call.
- Equate this lab with powerup.
- Claim a live stake transaction from this pure plan.
