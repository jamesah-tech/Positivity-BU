/* ---------- Gallery: hide broken image boxes ---------- */
document.querySelectorAll(".gallery img").forEach(i => i.addEventListener("error", () => i.classList.add("missing")));

/* ---------- Daily affirmation (changes each day) ---------- */
const daily = document.getElementById("daily");
if (daily) {
  const list = [
    "You are allowed to take up space.", "Progress counts, even when it’s slow.",
    "Someone is glad you’re here today.", "You don’t have to have it all figured out.",
    "Asking for help is a strength.", "Your effort matters more than the grade.",
    "Be as kind to yourself as you are to your friends.", "You belong here.",
    "One hard day doesn’t define you.", "Rest is part of the work.",
    "Your voice is worth hearing.", "You’ve gotten through hard days before.",
    "It’s okay to start small.", "You are more than your résumé."
  ];
  daily.textContent = list[Math.floor(Date.now() / 86400000) % list.length];
}

/* ---------- Message board with a basic filter ---------- */
const form = document.getElementById("noteForm");
if (form) {
  const blocked = ["fuck","shit","bitch","asshole","bastard","slut","whore","cunt","piss",
    "retard","fag","nigg","kill yourself","ugly","stupid","idiot","dumb","loser","hate you","worthless","shut up"];
  const notes = document.getElementById("notes"), msg = document.getElementById("msg"), input = document.getElementById("noteInput");

  // Lowercase, undo number/symbol swaps (f*ck, sh1t), drop spaces/punctuation, squash repeats (shiiit)
  const clean = t => t.toLowerCase().replace(/0/g,"o").replace(/[1!|]/g,"i").replace(/3/g,"e").replace(/[4@]/g,"a")
    .replace(/[5$]/g,"s").replace(/7/g,"t").replace(/[^a-z]/g,"").replace(/(.)\1+/g,"$1");
  const flat = list => list.map(clean);
  const blockedFlat = flat(blocked);

  function check(text) {
    if (/https?:|www\.|\.com|\.net|\.org|@|\d{3}[\s.-]?\d{3,4}/i.test(text)) return "Please leave out links, emails, and phone numbers.";
    const c = clean(text);
    if (blockedFlat.some(w => c.includes(w))) return "That message has language we can’t post. Try rewording it kindly.";
    return "";
  }
  function add(text, top = true) {
    const d = document.createElement("div"); d.className = "note"; d.textContent = text;
    top ? notes.prepend(d) : notes.append(d);
  }
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem("wtm-notes") || "[]"); } catch (e) {}
  ["You’re doing better than you think.", "Thanks for being a good friend.", "Your ideas matter in class."].forEach(t => add(t));
  saved.forEach(t => add(t));

  form.addEventListener("submit", e => {
    e.preventDefault();
    const text = input.value.trim(), problem = check(text);
    if (problem) { msg.textContent = problem; return; }
    add(text); saved.push(text);
    try { localStorage.setItem("wtm-notes", JSON.stringify(saved)); } catch (e) {}
    msg.textContent = "Thanks. Your message is posted."; input.value = "";
  });
}
