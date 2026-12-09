# Can I…? Group vs. chapter rules

An unofficial one-page FAQ for student organizers: what a Pathfinder AI safety group can do, what a For Safe AI chapter can do, and how to keep the two apart. Type a question, get the matching answer.

This is not a Kairos, Pathfinder or Hack Club site and it is not legal advice. If the page and your chapter lead disagree, go with your lead.

## How it works

Plain HTML, CSS and JavaScript. No build step, no backend, no tracking.

- `faq.js` holds every question and answer.
- `app.js` matches what someone types against those questions.
- `index.html` is the page.

## Add or change an answer

1. Open `faq.js`.
2. Copy an existing entry and edit `q` (question), `a` (answer), `v` (verdict: `yes`, `no`, `ask`, `must` or `info`) and `k` (extra words people might search).
3. Run `node test.js` to check the search still finds the right answers.
4. Commit and push. GitHub Pages updates the site in about a minute.

## Run it locally

Open `index.html` in a browser.
