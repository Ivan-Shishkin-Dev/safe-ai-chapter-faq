// Run with: node test.js
// Checks that everyday phrasings land on the right answer.
const { search } = require("./app.js");

const cases = [
  ["can I use club money for pizza at a chapter event", "Can I use my AI safety group's funding for chapter work?"],
  ["use pathfinder funds", "Can I use my AI safety group's funding for chapter work?"],
  ["buy a staffer coffee", "Can I buy coffee, lunch or a gift for a legislator or their staff?"],
  ["do I get paid", "Do chapter leads or volunteers get paid?"],
  ["is there a stipend", "Do chapter leads or volunteers get paid?"],
  ["say I'm from my AI safety club", "Can I say I'm from my university's AI safety club?"],
  ["endorse a candidate", "Can I support or oppose a candidate or a political party?"],
  ["post on social media", "Can I post about the bills on my personal social media?"],
  ["run a phone bank", "Can I ask the public to contact legislators, like a phone bank or an op-ed with a call to action?"],
  ["write an op-ed", "Can I ask the public to contact legislators, like a phone bank or an op-ed with a call to action?"],
  ["what if they ask about another bill", "What do I say if an office asks me about a different bill?"],
  ["I'm 17 can I join", "I'm under 18. Can I volunteer with a chapter?"],
  ["will kairos reimburse travel", "What will Kairos pay for?"],
  ["use the club mailing list", "Can I use my AI safety group's mailing list or other platforms for chapter work?"],
  ["book a room through my club", "Can I use my AI safety group's room bookings or supplies for chapter events?"],
  ["email my congressman as the chapter", "Can I contact members of Congress or local officials as a chapter?"],
  ["start a chapter in new york", "Can I start a chapter at a school outside California?"],
  ["say I work for kairos", "Can I say I work for Kairos or speak for Kairos?"],
  ["how do I introduce myself", "How do I introduce myself to a legislator's office?"],
  ["do I have to report meetings", "What do I have to report after a meeting or call?"],
  ["why are the groups separate", "Why do the group and the chapter have to be separate?"],
  ["who should I invite to the kickoff", "Who can I invite to a chapter kickoff event?"],
];

// These should NOT produce a confident answer.
const unknown = ["what is the weather today", "can I bring my dog", "parking at the capitol"];

let failed = 0;
for (const [query, expected] of cases) {
  const { results, confident } = search(query);
  const got = results[0] && results[0].entry.q;
  const ok = confident && got === expected;
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} "${query}" -> ${got || "(nothing)"} [${results[0] ? results[0].score.toFixed(2) : "-"}${confident ? "" : ", not confident"}]`);
}
for (const query of unknown) {
  const { results, confident } = search(query);
  if (confident) failed++;
  console.log(`${confident ? "FAIL" : "ok  "} "${query}" -> ${confident ? results[0].entry.q : "no clear answer"}`);
}
console.log(failed ? `\n${failed} failed` : "\nall passed");
process.exit(failed ? 1 : 0);
