// All the questions and answers on the site live here.
// To add one, copy an entry and edit it. Fields:
//   c: category heading
//   v: verdict: "yes", "no", "ask" (ask first), "must" (required) or "info"
//   q: the question
//   a: the answer
//   k: extra search words people might type (synonyms, slang)
const FAQ = [
  // ---------------------------------------------------------------- basics
  {
    c: "The basics",
    v: "info",
    q: "What's the difference between my AI safety group and a For Safe AI chapter?",
    a: "Your AI safety group (the Pathfinder group) is your campus AI safety club. A For Safe AI chapter is a campus team of student volunteers who talk to California legislators about AI safety. Chapters are run by Kairos and are separate from your university's AI safety group, even when the same people are in both.",
    k: "pathfinder club split two groups action advocacy what is chapter versus vs"
  },
  {
    c: "The basics",
    v: "info",
    q: "Why do the group and the chapter have to be separate?",
    a: "Lobbying rules. Most Pathfinder groups are fiscally sponsored by Hack Club, which doesn't allow lobbying. Kairos can lobby, so the chapter has to sit under Kairos and not under Hack Club.",
    k: "reason legal hack club fiscal sponsor sponsorship lobbying split apart"
  },
  {
    c: "The basics",
    v: "no",
    q: "Can my AI safety group lobby or contact legislators as a group?",
    a: "No. Most Pathfinder groups are fiscally sponsored by Hack Club, which doesn't allow lobbying. That's why chapters exist: lobbying happens through the chapter, under Kairos.",
    k: "club pathfinder lobby advocacy representative senator assemblymember politician office meeting"
  },
  {
    c: "The basics",
    v: "yes",
    q: "Can members of my AI safety group join the chapter?",
    a: "Yes. Group members are very welcome to join the chapter. Each person signs up through the chapter's join link.",
    k: "both same people member overlap club pathfinder sign up"
  },
  {
    c: "The basics",
    v: "yes",
    q: "Can I mention the chapter in my AI safety group's meetings or group chat?",
    a: "Yes, as long as it's clear the chapter is its own thing. What you can't do is run chapter work through the group: don't use the group's mailing list, platforms or official channels for chapter organizing or calls to action. If you're not sure which side of that line something is on, ask your chapter lead.",
    k: "announce talk about promote advertise recruit club pathfinder meeting chat discord slack"
  },
  {
    c: "The basics",
    v: "info",
    q: "What is the chapter working on right now?",
    a: "For this push, chapters are focused on California: supporting the ASSURE Act and the Keep Humans in Control Act. Your chapter lead has the current approved asks from Kairos.",
    k: "bills bill current campaign goal focus legislation"
  },

  // ----------------------------------------------------------------- money
  {
    c: "Money and resources",
    v: "no",
    q: "Can I use my AI safety group's funding for chapter work?",
    a: "No. Chapter work uses only Kairos's money, never Hack Club's. That means no Pathfinder funds and no Pathfinder cards.",
    k: "club pathfinder money budget grant card spend pay pizza food event expense hcb fund funds"
  },
  {
    c: "Money and resources",
    v: "no",
    q: "Can I use my AI safety group's room bookings or supplies for chapter events?",
    a: "No. No Pathfinder rooms or supplies for chapter work.",
    k: "club pathfinder room space booking reserve supplies materials printer printing equipment"
  },
  {
    c: "Money and resources",
    v: "no",
    q: "Can I use my AI safety group's mailing list or other platforms for chapter work?",
    a: "No. Don't use your Pathfinder group's platforms or mailing lists for chapter work, and keep calls to action off the group's official channels. Mentioning that the chapter exists is fine as long as it's clear it's a separate thing.",
    k: "club pathfinder email newsletter list slack discord instagram linkedin website account channel groupme"
  },
  {
    c: "Money and resources",
    v: "info",
    q: "What will Kairos pay for?",
    a: "Travel and reasonable food for chapter events. Anything else isn't covered in the current guidance, so ask your chapter lead before you spend.",
    k: "reimburse reimbursement cover cost expense travel gas train flight food pizza budget money funding"
  },
  {
    c: "Money and resources",
    v: "no",
    q: "Do chapter leads or volunteers get paid?",
    a: "No. There are no stipends for chapter work. Kairos does cover travel and reasonable food for events.",
    k: "stipend salary paid pay compensation wage money hourly"
  },
  {
    c: "Money and resources",
    v: "no",
    q: "Can I buy coffee, lunch or a gift for a legislator or their staff?",
    a: "No. Don't give officials or their staff anything of value, not even a coffee. Leaving a printed one-pager is fine and recommended.",
    k: "staffer gift meal drink swag merch sticker present treat official"
  },

  // ---------------------------------------------------------- representing
  {
    c: "How you represent yourself",
    v: "info",
    q: "How do I introduce myself to a legislator's office?",
    a: "As a student and a volunteer with your For Safe AI chapter, a program run by Kairos, a nonprofit.",
    k: "intro introduction say who am i identify represent affiliation title describe"
  },
  {
    c: "How you represent yourself",
    v: "no",
    q: "Can I say I'm from my university's AI safety club?",
    a: "No. When you're acting for the chapter, don't use your AI safety club's name. Use the chapter's name on meeting requests and sign-in sheets too.",
    k: "name pathfinder group mention affiliation represent sign in sheet meeting request club president"
  },
  {
    c: "How you represent yourself",
    v: "no",
    q: "Can I say I work for Kairos or speak for Kairos?",
    a: "No. Don't say you're Kairos staff. You're a volunteer with a chapter, which is a program run by Kairos.",
    k: "staff employee represent behalf official spokesperson"
  },
  {
    c: "How you represent yourself",
    v: "ask",
    q: "Do I need permission to do something in the chapter's name?",
    a: "Yes. Your chapter lead needs to approve any action you take in the chapter's name. You don't need permission to act in your own name.",
    k: "approval approve lead sign off allowed behalf chapter name action"
  },
  {
    c: "How you represent yourself",
    v: "yes",
    q: "Can I contact my legislators on my own, just as myself?",
    a: "Yes. On your own time and in your own name you can say and support whatever you like, with no permission needed. Once you use the chapter's name, chat or money, the chapter rules apply.",
    k: "personal individual own name private citizen myself call email write letter representative"
  },
  {
    c: "How you represent yourself",
    v: "info",
    q: "When do the chapter rules apply to me?",
    a: "Whenever you act as a chapter volunteer: in the chapter's name, at Kairos's or your lead's request, or using the chapter's chat or money. On your own time and in your own name, you can say and support whatever you like.",
    k: "rules scope personal time off duty private apply count"
  },

  // ------------------------------------------------------- what you can say
  {
    c: "What you can say",
    v: "no",
    q: "Can I bring up other bills or my own policy ideas in a chapter meeting with an office?",
    a: "Not as a chapter volunteer. Only raise the asks Kairos has approved.",
    k: "different bill other legislation topic issue own opinion improvise ask asks policy idea"
  },
  {
    c: "What you can say",
    v: "info",
    q: "What do I say if an office asks me about a different bill?",
    a: "Say Kairos hasn't taken a position on it yet. After that you can give your own view, as long as you say it's your personal opinion.",
    k: "other bill another legislation position stance opinion staffer asks question"
  },
  {
    c: "What you can say",
    v: "no",
    q: "Can I contact members of Congress or local officials as a chapter?",
    a: "Not for now. Chapters are focused on California state legislators for this push. Contact federal and local officials in your own name only.",
    k: "federal congress congressman congresswoman us senator house representative city council mayor county supervisor local"
  },
  {
    c: "What you can say",
    v: "no",
    q: "Can I support or oppose a candidate or a political party?",
    a: "Not as a chapter volunteer. Stay out of elections entirely: never support or oppose a candidate or a party. What you do on your own time and in your own name is up to you.",
    k: "endorse endorsement campaign election vote for democrat republican partisan candidate donate canvass"
  },
  {
    c: "What you can say",
    v: "no",
    q: "Can I tell an office that a vote will help or hurt them in the next election?",
    a: "No. As a chapter volunteer, never link a vote to an election.",
    k: "threaten reelection re-election polls voters primary electoral consequences vote out"
  },

  // -------------------------------------------------------- public outreach
  {
    c: "Posting and public outreach",
    v: "yes",
    q: "Can I post about the bills on my personal social media?",
    a: "Yes. You can post about the bills in your own name without approval.",
    k: "twitter x instagram tiktok linkedin tweet post personal account social story video"
  },
  {
    c: "Posting and public outreach",
    v: "yes",
    q: "Can the chapter's own account post about the bills?",
    a: "Yes, calls to action included, as long as the posts go roughly in the same direction as Encode's social post templates. Write your own posts instead of copying the templates word for word. Keep it off your Pathfinder group's official channels.",
    k: "chapter account instagram twitter x social media post call to action template encode"
  },
  {
    c: "Posting and public outreach",
    v: "ask",
    q: "Can I ask the public to contact legislators, like a phone bank or an op-ed with a call to action?",
    a: "Ask first. There are specific legal rules for asking the public to contact legislators, as opposed to doing it yourself or with volunteers who have signed up. Kairos encourages it but needs to confirm it's allowed. Run it by your chapter lead, who will check with Kairos.",
    k: "phone bank phonebank op-ed oped article newspaper petition flyer tabling table mass email grassroots public call to action letter drive"
  },
  {
    c: "Posting and public outreach",
    v: "ask",
    q: "Can I present to other clubs or community groups and ask them to call their legislators?",
    a: "It's encouraged, but it counts as asking the public to contact legislators, so run it by your chapter lead first.",
    k: "presentation talk speak other club organization community church rotary high school workshop house meeting event"
  },

  {
    c: "Posting and public outreach",
    v: "yes",
    q: "Who can I invite to a chapter kickoff event?",
    a: "Cast a wide net: your AI safety group's members, any EA group on campus, your friends and politically active campus groups. When you invite your AI safety group, make it clear the chapter is its own thing, and send invites from the chapter or yourself, not from the group's mailing list or official channels. Anyone who wants to volunteer signs up through your chapter's join link.",
    k: "kickoff event invite recruit recruiting outreach luma partiful first meeting attendees people launch"
  },

  // ---------------------------------------------------------------- joining
  {
    c: "Joining and starting a chapter",
    v: "info",
    q: "Who can join a chapter, and how?",
    a: "You need to be 18 or older. Every volunteer, leader or not, signs up through the join link their chapter lead sends out. It's a Kairos form that designates your work as volunteer advocacy and organizing under Kairos. Chapter leads also sign a lead agreement.",
    k: "sign up signup form join link volunteer agreement member eligibility requirements become"
  },
  {
    c: "Joining and starting a chapter",
    v: "no",
    q: "I'm under 18. Can I volunteer with a chapter?",
    a: "No. Chapter volunteers need to be 18 or older.",
    k: "17 16 minor age high school young freshman join sign up old enough"
  },
  {
    c: "Joining and starting a chapter",
    v: "info",
    q: "How do I start a chapter at my school?",
    a: "If your school already has a chapter, ask its lead for the join link. If it doesn't, email hi@forsafeai.org and Kairos will set up a call about starting one.",
    k: "found create launch new chapter begin lead contact email"
  },
  {
    c: "Joining and starting a chapter",
    v: "no",
    q: "Can I start a chapter at a school outside California?",
    a: "Not yet. Kairos will likely begin organizing national chapters soon. For now, activate your California contacts, like getting Californian students at your school to call their home districts' representatives.",
    k: "out of state other state national new york texas international abroad non-california"
  },
  {
    c: "Joining and starting a chapter",
    v: "info",
    q: "What counts as being \"in or from California\"?",
    a: "You are or could be registered to vote in California: you attend a California university, or you live in California when you're not in school. If that's not you, you can still help by getting Californians you know to contact their own representatives.",
    k: "resident residency registered vote voter home state out of state student qualify eligible"
  },

  // -------------------------------------------------------------- reporting
  {
    c: "Reporting",
    v: "must",
    q: "Do I need to tell anyone before I meet or call an office for the chapter?",
    a: "Yes. Before a meeting or scheduled call, tell your chapter lead who it's with, when it is, what you'll ask for and who's going. Your lead passes it on to Kairos, ideally 2 days ahead.",
    k: "notify heads up advance before meeting call schedule report lead inform"
  },
  {
    c: "Reporting",
    v: "must",
    q: "What do I have to report after a meeting or call?",
    a: "Within 3 days, your lead sends you a link to record the date and length, who you met, what you asked for and who went. For a call-in or letter drive, a rough count of how many people took part is enough.",
    k: "record log form afterwards follow up write up notes report meeting call letter drive"
  },
  {
    c: "Reporting",
    v: "info",
    q: "Why does Kairos need a record of every meeting and call?",
    a: "Kairos has to report what it spends on lobbying, so it needs a short record of every meeting and call with an office.",
    k: "why report record lobbying disclosure paperwork track"
  }
];

if (typeof module !== "undefined") module.exports = FAQ;
