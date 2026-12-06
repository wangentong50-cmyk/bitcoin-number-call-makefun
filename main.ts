// Call the Bitcoin Number — make.fun entry.
// Price basis (checked 2026-12-06 ~09:15 CST, CoinGlass/CoinGecko): BTC
// ~$43,100, down ~3% in 24h; Dec 5 low ~$40,800, Dec 5 close $45,028;
// Dec 4 flush to $42,000 on AI-encryption panic. The call: a relief bounce
// toward $44,000 into today's close, defended at $43,000, invalidated
// below $41,000. Being right is not scored — the number is definite and
// the reason is causal and checkable.
// Writes one original price call to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Bitcoin closes today at $44,000: the $41,000 flush washed out the leveraged longs, dip buyers are defending $43,000, and the oversold bounce has room to run — wrong if $41,000 breaks again.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, one definite number plus one sentence of why.
// Revision: header wording reviewed once more before submission; entry text unchanged.
