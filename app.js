// Question matching + page rendering. No dependencies, no network calls.
(function () {
  const FAQ_DATA = typeof FAQ !== "undefined" ? FAQ : require("./faq.js");

  const STOP = new Set(
    ("a an the i im ive me my mine we our us you your can could may might should would will " +
      "do does did done is are am be been was to of for in on at with and or if it its this that " +
      "these those as by from about what whats how when who which there any some so just get got " +
      "have has had need want allowed ok okay still also then than not no yes they them their will")
      .split(" ")
  );

  function stem(w) {
    if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
    if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
    if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
    if (w.length > 4 && w.endsWith("es")) return w.slice(0, -2);
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
    return w;
  }

  function tokens(text) {
    return text
      .toLowerCase()
      .replace(/[’']/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .split(" ")
      .filter((w) => w && !STOP.has(w))
      .map(stem);
  }

  // Build a tiny index: which words appear in each entry's question, keywords and answer.
  const index = FAQ_DATA.map((entry) => ({
    entry,
    q: new Set(tokens(entry.q)),
    k: new Set(tokens(entry.k || "")),
    a: new Set(tokens(entry.a)),
  }));

  const docFreq = new Map();
  index.forEach((doc) => {
    new Set([...doc.q, ...doc.k, ...doc.a]).forEach((t) => docFreq.set(t, (docFreq.get(t) || 0) + 1));
  });
  const N = index.length;
  const idf = (t) => Math.log(1 + N / (docFreq.get(t) || 0.5));

  function fieldHit(set, t) {
    if (set.has(t)) return 1;
    if (t.length >= 4) {
      for (const w of set) {
        if (w.length >= 4 && (w.startsWith(t) || t.startsWith(w))) return 0.6;
      }
    }
    return 0;
  }

  function search(query) {
    const qTokens = [...new Set(tokens(query))];
    if (!qTokens.length) return { results: [], confident: false };
    const max = qTokens.reduce((sum, t) => sum + idf(t) * 3, 0);
    const scored = index
      .map((doc) => {
        let score = 0;
        let matched = 0;
        qTokens.forEach((t) => {
          const best = Math.max(fieldHit(doc.q, t) * 3, fieldHit(doc.k, t) * 2.5, fieldHit(doc.a, t) * 1);
          if (best > 0) matched++;
          score += best * idf(t);
        });
        return { entry: doc.entry, score: score / max, matched };
      })
      .filter((r) => r.score > 0.1)
      .sort((x, y) => y.score - x.score);
    const top = scored[0];
    // Confident only if the best entry matches at least two of the words asked,
    // or every word. One shared word out of several is a coincidence.
    const confident = !!top && top.score >= 0.3 && (top.matched >= 2 || top.matched === qTokens.length);
    return {
      results: top ? scored.filter((r) => r.score >= top.score * 0.6).slice(0, 3) : [],
      confident,
    };
  }

  if (typeof module !== "undefined") module.exports = { search };
  if (typeof document === "undefined") return;

  // ------------------------------------------------------------ rendering
  const VERDICT = {
    yes: "Yes",
    no: "No",
    ask: "Ask first",
    must: "Required",
    info: "Good to know",
    unknown: "Not covered",
  };

  function card(entry, open) {
    const d = document.createElement("details");
    d.className = "qa v-" + entry.v;
    d.open = !!open;
    const s = document.createElement("summary");
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = VERDICT[entry.v];
    const q = document.createElement("span");
    q.className = "q";
    q.textContent = entry.q;
    s.append(badge, q);
    const a = document.createElement("p");
    a.className = "a";
    a.textContent = entry.a;
    d.append(s, a);
    return d;
  }

  const input = document.getElementById("ask");
  const answer = document.getElementById("answer");
  const browse = document.getElementById("browse");

  // Browse-all list, grouped by category.
  const groups = new Map();
  FAQ_DATA.forEach((e) => {
    if (!groups.has(e.c)) groups.set(e.c, []);
    groups.get(e.c).push(e);
  });
  groups.forEach((entries, name) => {
    const section = document.createElement("section");
    const h = document.createElement("h3");
    h.textContent = name;
    section.append(h);
    entries.forEach((e) => section.append(card(e, false)));
    browse.append(section);
  });

  function render() {
    const query = input.value.trim();
    answer.replaceChildren();
    if (!query) return;
    const { results, confident } = search(query);
    if (!confident) {
      const none = document.createElement("div");
      none.className = "none";
      const strong = document.createElement("strong");
      strong.textContent = "No clear answer for that yet.";
      const rest = document.createElement("span");
      rest.append(" Don't guess: ask your chapter lead, or email ");
      const mail = document.createElement("a");
      mail.href = "mailto:hi@forsafeai.org";
      mail.textContent = "hi@forsafeai.org";
      rest.append(mail, ".");
      none.append(strong, rest);
      answer.append(none);
      if (results.length) {
        const label = document.createElement("p");
        label.className = "hint";
        label.textContent = "Closest questions:";
        answer.append(label);
        results.forEach((r) => answer.append(card(r.entry, false)));
      }
      return;
    }
    results.forEach((r, i) => answer.append(card(r.entry, i === 0)));
  }

  input.addEventListener("input", render);
  document.getElementById("ask-form").addEventListener("submit", (e) => {
    e.preventDefault();
    render();
  });
  document.querySelectorAll("[data-example]").forEach((b) => {
    b.addEventListener("click", () => {
      input.value = b.dataset.example;
      render();
      input.focus();
    });
  });
})();
