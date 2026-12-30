# One paid credit does not shrink a need of 2

`planAutoStake` skips the stake only when paid credits cover the whole free-credit gap. They are not subtracted from the amount.

| Free | Paid | Need | Plan |
| --- | --- | --- | --- |
| 0 | 1 | 2 | stake `2` |
| 0 | 0 | 32 | stake `32` |
| 0 | 0 | 33 | `bad_amount` |

`32` is the largest need this planner accepts. `33` is refused. The stake for a need of `2` stays `2` even though one paid credit is sitting on the account.

`applyStakeCredit` of `2` when free credits are already `999999` stops at `1000000`. It does not become `1000001`. The cap is `MAX_CREDITS`.

This file does not send a stake to `orng.wax`.
