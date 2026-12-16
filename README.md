# Cold Email Formula Any Sales Team Can Send

[![make.fun](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![rank](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/vansouthrace/cold-email-formula-dec16/rank.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![reward](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/vansouthrace/cold-email-formula-dec16/reward.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)

A reusable cold email formula for any product: three subject line variants, a short personalized opener, one low-friction call to action, and a follow-up message that adds new value instead of bumping the thread.

## How it works

Fill in the placeholders once at the top — `[First]`, `[Company]`, `[Trigger]`, `[Pain]`, `[Product]`, `[Proof]`, `[Sender]` — then reuse the same values in the subject line, email body, and follow-up. Delete the fill-once line before sending, pick one subject, and the email is ready to copy-paste.

The call to action asks for a one-keystroke reply (1 for a 60-second example, 2 to close the loop) instead of calendar time, and the day-3 follow-up delivers a concrete customer example plus a 3-step map offer rather than "just bumping this."

## Placeholder guide

| Placeholder | Fill with | Example |
| --- | --- | --- |
| `[Trigger]` | A recent, checkable event | "your new Berlin office" |
| `[Pain]` | The costly manual work | "manual invoice chasing" |
| `[Proof]` | One customer + one number | "Acme cut chasing time 40%" |
| `[similar customer]` | A peer they respect | "a 60-person logistics team" |

Keep every subject under roughly 40 characters so it reads fully on a phone, and never send with a bracket still showing.

## Run

```bash
node main.ts
```

`main.ts` writes the finished formula to `/output/entry.txt` (creating `/output` if needed) and prints its character count. The entry is under the 1000-character limit.

## License

MIT
