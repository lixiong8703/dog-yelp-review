/**
 * A Dog's One-Line Yelp Review — make.fun bounty entry
 * Slug: u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9
 *
 * CANDIDATE POOL (18 candidates, all dog first-person one-line Yelp reviews;
 * char/word counts measured by script, see TOURNAMENT.md):
 *  1. (26w/128c) One star. The vet sniffed my butt, poked my belly, then charged my human for the privilege. The treat was a bribe and I took it.
 *  2. (25w/124c) One star. The vacuum roars, eats my fur, and chases me into the corner. I barked at it for an hour. It has never apologized.
 *  3. (22w/129c) Five stars. The mailman comes every day, smells like adventure, and never once brings me the package. I will bark again tomorrow.
 *  4. (22w/120c) One star. Bath time smells like betrayal, tastes like soap, and ends with a towel prison. I shook on everyone. Worth it.
 *  5. (24w/125c) Five stars. A piece of cheese fell on the floor and nobody claimed it for a full three seconds. Best restaurant in the house.
 *  6. (21w/120c) Five stars. The doorbell rang, I barked, and a stranger left. My security system works perfectly and I take full credit.
 *  7. (23w/125c) Two stars. The vet has great treats and terrible hands. I forgave him for the thermometer, but I will never forget the smell.
 *  8. (23w/115c) One star. The vacuum ate my favorite sock, my dignity, and one entire biscuit. I peed on its cord. We are even now.
 *  9. (24w/129c) Five stars. The squirrel lives in the tree, taunts me daily, and has never once come down to fight. Ten out of ten entertainment.
 * 10. (22w/123c) One star. They lured me with peanut butter, then water happened. I have filed a formal complaint with the cat. She laughed.
 * 11. (21w/119c) Five stars. Dropped cheese, floor flavor, zero waiting time. I would give six stars if the rules allowed dogs to count.
 * 12. (22w/127c) One star. The mailman visits daily, teases me through the window, and leaves without a single treat. I barked. He smiled. Rude.
 * 13. (25w/127c) One star. The vet said 'good boy' while doing something very bad to my back end. The cookie afterward was hush money. I ate it.
 * 14. (23w/126c) Five stars. The doorbell is my favorite song. I sing along every time, loudly, in the key of emergency. The neighbors love it.
 * 15. (23w/134c) One star. The bath smelled like lavender and lies. I emerged damp, betrayed, and smelling like a candle. Never again. See you Tuesday.
 * 16. (24w/130c) Five stars. The vacuum is my nemesis, my rival, my cardio. I chased it for twenty minutes and it never once caught me. Undefeated.
 * 17. (24w/131c) Five stars. The mailman brings the smells of the whole world to my door and never asks for anything. A true professional. I barked.
 * 18. (26w/126c) One star. The cheese fell, I ate it in 0.4 seconds, and then they had the nerve to call it 'dropped.' It was delivered. To me.
 *
 * ELIMINATION TOURNAMENT (judged in the judge brief's own order 1->5:
 * 1 on-topic dog Yelp review, 2 dog logic drives the verdict, 3 last line
 * lands and re-reads the rest, 4 one line with no wasted clauses, 5 the star
 * rating is itself part of the joke). Full per-round reasons: TOURNAMENT.md.
 * Round 1 (criterion 3): #2, #6, #9, #14, #16, #17 out — flat endings.
 * Round 2: #1 beats #7, #12 beats #3, #4 beats #10, #5 beats #11,
 *   #18 beats #8, #15 beats #13 — the ending must re-read the review.
 * Round 3: #1 beats #12, #5 beats #4, #15 beats #18.
 * Final: #1 beats #5 (bribe confession out-re-reads the restaurant label),
 *   then #15 beats #1: "Never again. See you Tuesday." re-reads the WHOLE
 *   review — every complaint was performative, the dog goes back every
 *   Tuesday — while #1's "I took it" re-reads only the treat.
 *
 * CHAMPION (entry): #15
 * RUNNER-UP:        #1 — "One star. The vet sniffed my butt, poked my belly,
 *                   then charged my human for the privilege. The treat was a
 *                   bribe and I took it."
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "One star. The bath smelled like lavender and lies. I emerged damp, betrayed, and smelling like a candle. Never again. See you Tuesday.";

// Regression guards for the current champion entry: the entry must stay
// anchored in the dog's sense of smell, the bath-time subject, and a star
// rating that is itself part of the joke, so a future edit cannot drift into
// a generic cute-dog line. All three sets use words the champion line
// actually contains.
const SMELL_ANCHORS: readonly string[] = ["lavender", "smell", "candle"];
const SUBJECT_ANCHORS: readonly string[] = ["bath"];
const STAR_ANCHORS: readonly string[] = ["One star", "star"];
// The punchline is the whole win (judge criterion 3): the closing reversal
// "Never again. See you Tuesday." re-reads every complaint as performative.
// Guard it explicitly so no future edit can keep the setup and drop the landing.
const LANDING_ANCHORS: readonly string[] = ["See you Tuesday"];

function gate(entry: string): void {
  const chars: number = entry.length;
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (chars < 1 || chars > 200) {
    throw new Error(`gate fail: char count ${chars} outside 1-200`);
  }
  const lower: string = entry.toLowerCase();
  if (!SMELL_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      "gate fail: entry has no smell anchor (lavender/smell/candle)",
    );
  }
  if (!SUBJECT_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error("gate fail: entry has no bath-time subject anchor");
  }
  if (!STAR_ANCHORS.some((anchor) => entry.includes(anchor))) {
    throw new Error("gate fail: entry has no star rating");
  }
  if (!LANDING_ANCHORS.some((anchor) => entry.includes(anchor))) {
    throw new Error(
      "gate fail: entry lost its landing line (See you Tuesday)",
    );
  }
}

gate(ENTRY);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
