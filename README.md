# Auto-stake WAX for free ORNG credits

Educational planner: a free-credit shortfall becomes an **unsent** stake toward `orng.wax`, then `applyStakeCredit`. Pure TypeScript. `npm test` does not stake and does not broadcast.

`orng.wax` is a WAX randomness contract. This planner does not stake on EOS, Telos, or XPR. Official service: [wax-orng](https://github.com/worldwide-asset-exchange/wax-orng).

One paid credit does not shrink a need of `2`: the plan still stakes `2`. Need `32` is allowed. Need `33` is refused. Two credits on top of `999999` stop at `1000000`. [PAID-DOES-NOT-SHRINK.md](PAID-DOES-NOT-SHRINK.md).

| Doc | Role |
| --- | --- |
| [EDUCATION.md](EDUCATION.md) | When to stake |
| [WORKED-EXAMPLES.md](WORKED-EXAMPLES.md) | Tables |
| [TIPS.md](TIPS.md) | Product tips |
| [SECURITY.md](SECURITY.md) | Gaps |
| [SOURCES.md](SOURCES.md) | wax-orng |

```bash
npm test
```

MIT — Pixel Journey
