import { mkdirSync, writeFileSync } from "node:fs";

const entry = `FILL ONCE, reuse everywhere (delete before sending):
[First] [Company] [Trigger: news/hire/launch] [Pain] [Product] [Proof: customer + result] [Sender]

SUBJECTS (pick one):
1. [First], saw [Trigger] at [Company]
2. Fix [Pain] without extra hires?
3. [Proof result] for [Company] too?

EMAIL:
Hi [First],

Saw [Trigger] at [Company]. Teams at that stage usually lose hours every week to [Pain], and it only gets worse as you grow.

[Product] removes that work: [Proof]. Setup takes minutes.

Worth a look? Reply 1 and I'll send a 60-second example built for [Company]. Reply 2 and I'll close the loop. No call needed either way.

[Sender]

FOLLOW-UP (day 3, new value, no bump):
Hi [First], one concrete example: [similar customer] cut [Pain] by [result] in [timeframe] with [Product]. Want the same 3 steps mapped for [Company]? Reply "map" and I'll send it. Timing off? Reply "later" and I'll check back next quarter. - [Sender]

Send Tue-Thu morning.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${[...entry].length} characters)`);
