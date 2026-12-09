// Run with: node test.js
// Checks that everyday phrasings land on the right answer.
const { search } = require("./app.js");

const cases = [
  ["can I use club money for pizza at a chapter event", "Can I use my AI safety group's funding for chapter work?"],
  ["use pathfinder funds", "Can I use my AI safety group's funding for chapter work?"],
  ["buy a staffer coffee", "Can I buy coffee, lunch or a gift for a legislator or their staff?"],
  ["do I get paid", "Do chapter leads or volunteers get paid or get a stipend?"],
  ["is there a stipend", "Do chapter leads or volunteers get paid or get a stipend?"],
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
  ["can I be president of both", "Can one person lead both the AI safety group and the chapter?"],
  ["co-host an event with my club", "Can my AI safety group co-host or co-sponsor a chapter event?"],
  ["how do I get reimbursed", "How do I get reimbursed for chapter expenses?"],
  ["will they pay for stamps", "Will Kairos cover stamps, printing or other supplies?"],
  ["can we fundraise", "Can I spend my own money, fundraise or accept donations for the chapter?"],
  ["can I talk to a reporter", "Can I talk to journalists or give an interview about the chapter?"],
  ["I'm an international student", "Can international students or non-citizens volunteer?"],
  ["can alumni join", "Can non-students join, like alumni, faculty or community members?"],
  ["do I need to register as a lobbyist", "Do I need to register as a lobbyist?"],
  ["can I say what school I go to", "Can I say which school I go to and what I study?"],
  ["can the club instagram repost the chapter", "Can my AI safety group's official account share or repost chapter posts?"],
  ["put up flyers", "Can I put up flyers or run a table for the chapter?"],
  ["testify at a hearing", "Can I testify at a hearing, or organize a rally or protest, as the chapter?"],
  ["can I bring friends to the meeting", "Can I bring other people to a meeting with an office?"],
  ["I accidentally used club funds", "What should I do if I already broke one of these rules?"],
  ["do I have to follow the script", "Can I use my own words instead of the talking points?"],
  ["can we have beer at the event", "Can we serve alcohol at a chapter event?"],
  ["email the governor", "Can I contact legislators who don't represent me, or the Governor's office?"],
  ["do I need to log emails I send", "Do I need to report phone calls, emails and letters too?"],
  ["can the club talk about the bills", "Can my AI safety group discuss the bills or AI policy at its own meetings?"],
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
