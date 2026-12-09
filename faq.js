// All the questions and answers on the site live here.
// To add one, copy an entry and edit it. Fields:
//   c: category heading
//   v: verdict: "yes", "no", "ask" (ask first), "must" (required), "info",
//      or "unknown" (the guidance doesn't answer it yet)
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
    q: "Do chapter leads or volunteers get paid or get a stipend?",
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
  },
  {
    c: "Reporting",
    v: "must",
    q: "Do I need to report phone calls, emails and letters too?",
    a: "Yes. Kairos asks to know every time you contact an office as a chapter volunteer. Meetings and scheduled calls get a short record through the link your lead sends. For a call-in or letter drive, a rough count of who took part is enough.",
    k: "email letter phone call log every time individual record report contact each"
  },

  // Entries below are grouped on the page by their "c" value, not by position.
  // ------------------------------------------------------- basics, continued
  {
    c: "The basics",
    v: "unknown",
    q: "Can one person lead both the AI safety group and the chapter?",
    a: "The current guidance doesn't say. Group members are welcome to join the chapter, but it doesn't address holding a leadership role in both. Ask Kairos at hi@forsafeai.org before you take on both.",
    k: "president organizer both roles same person dual lead leader officer board pathfinder fellow"
  },
  {
    c: "The basics",
    v: "ask",
    q: "Can my AI safety group co-host or co-sponsor a chapter event?",
    a: "Ask first, and assume the group can't contribute anything. Chapter work can't use the group's funds, cards, rooms, supplies, platforms or mailing lists, and the chapter has to be clearly its own thing. The guidance doesn't mention co-hosting by name.",
    k: "cohost co-host cosponsor joint event together collaborate partner collab banner club fair shared"
  },
  {
    c: "The basics",
    v: "unknown",
    q: "Can my AI safety group discuss the bills or AI policy at its own meetings?",
    a: "The current guidance doesn't draw this line. It says the group can't lobby, and that you can talk about the chapter at group meetings. It doesn't say where discussing a bill ends and lobbying begins. Ask Kairos before running a group session on the bills, and keep calls to action in the chapter.",
    k: "club pathfinder educational reading group policy discussion legislation teach session workshop governance"
  },
  {
    c: "The basics",
    v: "unknown",
    q: "Can my AI safety group host a legislator or staffer as a speaker?",
    a: "The current guidance doesn't cover this for the group. It only suggests inviting a legislator to a chapter event. Since the group can't lobby, ask Kairos before the group invites an elected official.",
    k: "club pathfinder invite speaker politician senator assemblymember guest panel elected official"
  },
  {
    c: "The basics",
    v: "no",
    q: "Can my AI safety group's official account share or repost chapter posts?",
    a: "No. Keep chapter posts and calls to action off your Pathfinder group's official channels.",
    k: "repost retweet share story instagram club account linkedin newsletter promote cross-post crosspost"
  },

  // -------------------------------------------------------- money, continued
  {
    c: "Money and resources",
    v: "unknown",
    q: "How do I get reimbursed for chapter expenses?",
    a: "The current guidance says Kairos covers travel and reasonable food for events, but it doesn't describe the process, the limits or what receipts you need. Ask your chapter lead before you spend, and keep your receipts.",
    k: "reimbursement reimbursed receipt expense claim form process pay back refund how long limit submit"
  },
  {
    c: "Money and resources",
    v: "ask",
    q: "Will Kairos cover stamps, printing or other supplies?",
    a: "Ask before you buy. The guidance only lists travel and reasonable food for events. It doesn't mention stamps, envelopes, printing or other supplies.",
    k: "stamp envelope postcard print printing flyer poster one-pager materials sticker merch cost buy pay reimburse"
  },
  {
    c: "Money and resources",
    v: "ask",
    q: "Can I spend my own money, fundraise or accept donations for the chapter?",
    a: "Ask first. The guidance says chapter work uses only Kairos's money. It doesn't say anything about personal spending, fundraising or donations.",
    k: "donate donation fundraiser fundraising venmo gofundme sponsor own pocket personal student government grant outside funding"
  },
  {
    c: "Money and resources",
    v: "no",
    q: "Can my AI safety group pay for chapter members' travel to Sacramento or a district office?",
    a: "No. That's chapter work, so it can't come from Pathfinder funds. Kairos covers travel for chapter events.",
    k: "gas train uber bus mileage trip capitol drive club pathfinder"
  },
  {
    c: "Money and resources",
    v: "unknown",
    q: "Can we serve alcohol at a chapter event?",
    a: "The current guidance doesn't say. Kairos covers reasonable food for events. Ask your chapter lead before planning anything with alcohol.",
    k: "beer wine drinks bar party social happy hour"
  },
  {
    c: "Money and resources",
    v: "unknown",
    q: "Pathfinder pays me for organizing my group. Can I do chapter work during that time?",
    a: "The current guidance doesn't say. Pathfinder money can't fund chapter work, so ask Kairos how to keep your stipend time and your chapter time separate.",
    k: "grad student graduate stipend paid organizer hours fellowship fellow mentor"
  },

  // ------------------------------------------------- representing, continued
  {
    c: "How you represent yourself",
    v: "yes",
    q: "Can I say which school I go to and what I study?",
    a: "Yes. Share where you go to school and what you study, and mention any other ties to the legislator's district. Just don't name your AI safety club.",
    k: "university attend college major degree computer science credentials background mention name"
  },
  {
    c: "How you represent yourself",
    v: "unknown",
    q: "Can I say the chapter is part of my university, use its logo, or register as a student organization?",
    a: "The current guidance doesn't say. You can say you're a student there. For anything that implies the university backs the chapter, or for registering it as an official student organization, check your school's rules and ask Kairos.",
    k: "logo branding official registered rso campus recognition affiliated endorsed charter student government org"
  },
  {
    c: "How you represent yourself",
    v: "unknown",
    q: "Can I talk to journalists or give an interview about the chapter?",
    a: "The current guidance doesn't cover press. Speaking in the chapter's name needs your lead's approval, so check with your lead and Kairos before talking to a reporter as a chapter volunteer. In your own name you can say what you like.",
    k: "press media reporter journalist interview newspaper quote podcast news student paper"
  },
  {
    c: "How you represent yourself",
    v: "info",
    q: "What should I do if I already broke one of these rules?",
    a: "The guidance doesn't spell this out. Tell your chapter lead or Kairos as soon as you notice, so they can sort it out.",
    k: "mistake accident messed up already did wrong violated oops sorry trouble accidentally used club funds group name money by mistake"
  },

  // --------------------------------------------- what you can say, continued
  {
    c: "What you can say",
    v: "yes",
    q: "Can I use my own words instead of the talking points?",
    a: "Yes. You don't need to say exactly what Kairos says, and a personal message lands better than a copied script. What has to stay fixed is the policy ask: don't improvise on what you're asking the office to do.",
    k: "script follow stick talking points wording personal story pitch verbatim paraphrase read"
  },
  {
    c: "What you can say",
    v: "yes",
    q: "Can I contact legislators who don't represent me, or the Governor's office?",
    a: "Yes. Your own Assemblymember and State Senator matter most, but chapters also contact legislative leaders, committee chairs, nearby districts' legislators and the Governor's office.",
    k: "other district out of district not my representative governor leadership speaker committee chair different email call write"
  },
  {
    c: "What you can say",
    v: "ask",
    q: "Can I testify at a hearing, or organize a rally or protest, as the chapter?",
    a: "Ask first. The guidance doesn't mention either. Anything in the chapter's name needs your lead's approval, and anything that asks the public to act needs Kairos to confirm it's allowed.",
    k: "testify testimony hearing public comment rally protest demonstration march walkout"
  },
  {
    c: "What you can say",
    v: "yes",
    q: "Can I do chapter work from home over winter break?",
    a: "Yes. If you'll be home in California, look up your home district's legislators too. The same rules apply: tell your lead before any meeting or scheduled call.",
    k: "break winter holiday home district hometown remote vacation"
  },
  {
    c: "What you can say",
    v: "yes",
    q: "Can I bring other people to a meeting with an office?",
    a: "Yes. A small group of 2 to 4 is recommended. Tell your lead who's going, and make sure everyone taking part as a chapter volunteer has signed up through the join link.",
    k: "friends group together alone solo how many people attend bring"
  },
  {
    c: "What you can say",
    v: "yes",
    q: "Can I leave a handout with the office?",
    a: "Yes. Leaving a printed one-pager is recommended. Don't leave anything of value.",
    k: "one-pager leave-behind flyer handout paper printout document brochure"
  },
  {
    c: "What you can say",
    v: "yes",
    q: "Can I share what an office told me with other volunteers?",
    a: "Yes. Post what you learn in your chapter chat, like which offices were friendly and who covers AI, so others can build on it. Keep it in chapter channels, not your AI safety group's.",
    k: "notes takeaways share information debrief chat tell others learned"
  },

  // ---------------------------------------------- public outreach, continued
  {
    c: "Posting and public outreach",
    v: "no",
    q: "Can I copy Encode's post templates word for word?",
    a: "No. Work from them, but write the post in your own words.",
    k: "template copy paste encode social verbatim caption"
  },
  {
    c: "Posting and public outreach",
    v: "yes",
    q: "Can the chapter join events run by other organizations, like a mass call-in?",
    a: "Yes. Chapters can join coalition events such as mass calls.",
    k: "coalition partner organization day of action joint other groups call-in"
  },
  {
    c: "Posting and public outreach",
    v: "info",
    q: "What kinds of events can a chapter run?",
    a: "Intro meetings, call-ins and letter-writing nights are the standard ones. The chapter lead recruits volunteers and runs the events.",
    k: "event ideas letter writing night call-in intro meeting host organize activities"
  },
  {
    c: "Posting and public outreach",
    v: "ask",
    q: "Can the chapter invite a legislator to speak at a chapter event?",
    a: "It's a suggested idea, but it's an action in the chapter's name, so get your lead's approval first. The nothing-of-value rule still applies to officials and staff at your event.",
    k: "invite legislator speaker host guest senator assemblymember town hall"
  },
  {
    c: "Posting and public outreach",
    v: "ask",
    q: "Can I put up flyers or run a table for the chapter?",
    a: "Flyers and tabling in the chapter's name need your lead's approval. If they ask the public to contact legislators, your lead also needs to check with Kairos first.",
    k: "flyer poster tabling booth quad chalk sign campus advertise"
  },
  {
    c: "Posting and public outreach",
    v: "ask",
    q: "Can I create a social media account or group chat for the chapter?",
    a: "Check with your lead first, since it acts in the chapter's name. Chapter accounts can post about the bills. Keep them separate from your AI safety group's accounts.",
    k: "create make new instagram twitter x page signal discord whatsapp groupme"
  },

  // ------------------------------------------------------ joining, continued
  {
    c: "Joining and starting a chapter",
    v: "unknown",
    q: "Can international students or non-citizens volunteer?",
    a: "The current guidance doesn't say. It defines being \"in or from California\" as being able to register to vote there, which may not fit you. Ask Kairos at hi@forsafeai.org.",
    k: "international visa f1 f-1 noncitizen non-citizen citizen citizenship green card immigrant foreign daca"
  },
  {
    c: "Joining and starting a chapter",
    v: "unknown",
    q: "Can non-students join, like alumni, faculty or community members?",
    a: "The current guidance doesn't say. It describes chapters as campus teams of student volunteers. Ask Kairos.",
    k: "alumni alum graduated faculty professor staff community member parent non-student nonstudent"
  },
  {
    c: "Joining and starting a chapter",
    v: "yes",
    q: "I go to school in California but I'm from another state. Can I take part?",
    a: "Yes. Attending a California university counts as being in California. If you're registered to vote in another state, you can update your registration to California.",
    k: "out of state student attend california university registered elsewhere home state"
  },
  {
    c: "Joining and starting a chapter",
    v: "info",
    q: "I'm from California but go to school in another state. What can I do?",
    a: "You count as from California, so your home district's legislators are yours to contact. Chapters can't be formed at schools outside California yet, so email hi@forsafeai.org to ask how to plug in.",
    k: "home california out of state school college elsewhere hometown away"
  },
  {
    c: "Joining and starting a chapter",
    v: "info",
    q: "Do I have to be registered to vote?",
    a: "You qualify if you are or could be registered to vote in California, so being eligible is what counts. If you're registered in another state but live or study in California, you can update your registration.",
    k: "voter registration register vote registered eligible"
  },
  {
    c: "Joining and starting a chapter",
    v: "info",
    q: "What support do chapter leads get from Kairos?",
    a: "Guidance on what to ask for and when, talking points, travel and reasonable food for events, a group chat and weekly sync for chapter leads, and advice by email at hi@forsafeai.org.",
    k: "help support resources training sync chat signal advice mentorship"
  },
  {
    c: "Joining and starting a chapter",
    v: "unknown",
    q: "Do I need to register as a lobbyist?",
    a: "The current guidance doesn't address this. It says the join form designates your work as volunteer advocacy under Kairos, and that Kairos reports its own lobbying spending. If you're worried, ask Kairos.",
    k: "lobbyist registration legal law fppc illegal liability liable"
  },
  {
    c: "Joining and starting a chapter",
    v: "info",
    q: "Who do I ask if my question isn't here?",
    a: "Your chapter lead first. For anything they can't answer, email Kairos at hi@forsafeai.org.",
    k: "contact help question who ask email support unsure"
  }
];

if (typeof module !== "undefined") module.exports = FAQ;
