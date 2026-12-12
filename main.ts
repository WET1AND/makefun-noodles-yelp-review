// Instant noodles' one-line Yelp review of owner's life choices (<=199).
// Judge brief: Yelp review from inside one packet, star rating in the voice,
// sharp detail from that particular night, fresh angle, one payoff built
// from the setup rather than a pile of jokes. Output /output/entry.txt.
// Chosen by pairwise elimination over 8 candidates; see ../candidates.md.
// Parent review: March -> 2:14am -> third emergency -> unwashed mug
// escalates in one night; "symptom" verdict is the single payoff.
// Winning pattern: specific scene + numbers, ending twist, title = the line.
// The emergency premise escalates all night — bought in March, third
// "emergency" this week at 2:14am, spreadsheet due at 9, eaten from the
// unwashed mug and called dinner — so "I'm not a plan; I'm a symptom"
// lands as the verdict on his life choices, not a tacked-on gag. 194/199.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 199;
const review =
  "★★☆☆☆ Bought in March 'for emergencies.' It's 2:14am, third emergency this week, spreadsheet due at 9, and he's eating me from the unwashed mug, calling it dinner. I'm not a plan; I'm a symptom.";
if (review.length > LIMIT) throw new Error("entry too long: " + review.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review.length, review);
