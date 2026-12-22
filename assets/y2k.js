/* Retro page extras: profile song, chatroom with yourself, visitor counter */

/* =====================================================================
   PROFILE SONG. Paste a YouTube link to the song (any link from the
   Share button works). Or, if you own a license to an MP3, put the file
   in assets/y2k/ and set file to e.g. "assets/y2k/song.mp3".
   ===================================================================== */
const SONG = {
  title: "Dreamscape",
  artist: "009 Sound System",
  youtube: "",
  file: "assets/y2k/song.mp3",
  credit: 'audio: "Mercury" by Silverman Sound · <a href="https://www.silvermansound.com/free-music/mercury" target="_blank" rel="noopener">silvermansound.com</a>'
};

(() => {
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} }
  };

  /* visitor counter (counts your own visits on this computer) */
  const v = (+store.get("y2k-visits") || 0) + 1;
  store.set("y2k-visits", v);
  const vc = document.getElementById("visits");
  if (vc) vc.textContent = String(v).padStart(6, "0");

  /* profile song: plays automatically, no visible player bar */
  const box = document.getElementById("song");
  if (box && SONG.file) {
    const name = `${SONG.artist} - ${SONG.title}`;
    box.innerHTML = `
      <div class="player">
        <div class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <div class="np"><span>${name} ★ ${name} ★ </span></div>
        <button class="mute" id="songMute" title="Mute">🔊</button>
      </div>`;
    const audio = new Audio(SONG.file);
    audio.loop = true; audio.volume = 0.6;
    const player = box.querySelector(".player"), mute = document.getElementById("songMute");
    const start = () => audio.play().then(() => player.classList.add("on")).catch(() => {});
    // browsers only allow sound after the visitor interacts, so retry on the first click or key
    start();
    const kick = () => { if (audio.paused && !audio.muted) start(); };
    ["pointerdown", "keydown", "touchstart"].forEach(t => document.addEventListener(t, kick, { once: true, capture: true }));
    mute.onclick = e => {
      e.stopPropagation();
      audio.muted = !audio.muted;
      mute.textContent = audio.muted ? "🔇" : "🔊";
      if (!audio.muted && audio.paused) start();
      player.classList.toggle("on", !audio.muted && !audio.paused);
    };
  } else if (box) {
    box.innerHTML = `<p class="small">no song loaded yet...</p>`;
  }
  const credit = document.getElementById("songCredit");
  if (credit) credit.innerHTML = SONG.credit || "";

  /* chatroom */
  const log = document.getElementById("chatLog");
  if (!log) return;
  const form = document.getElementById("chatForm"), msg = document.getElementById("chatMsg");
  const ME = "milk_enjoyer_04";
  const colors = { [ME]: "#009a17" };
  let history = [];
  try { history = JSON.parse(store.get("y2k-chat") || "[]"); } catch { history = []; }

  const smileys = s => s.replace(/:\)/g, "☺").replace(/<3/g, "♥").replace(/:D/g, "😁").replace(/;\)/g, "😉").replace(/:\(/g, "☹");
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function line(m) {
    const p = document.createElement("p");
    if (m.sys) { p.className = "sys"; p.textContent = m.text; }
    else p.innerHTML = `<time>[${m.time}]</time><b style="color:${colors[m.who] || "#000"}">${esc(m.who)}:</b>${esc(smileys(m.text))}`;
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
  }
  function render() {
    log.innerHTML = "";
    line({ sys: true, text: "*** you have entered the chatroom ***" });
    if (!history.length) line({ sys: true, text: "*** it's just you in here. say hi 2 urself ***" });
    history.forEach(line);
  }
  const save = () => store.set("y2k-chat", JSON.stringify(history.slice(-200)));

  form.addEventListener("submit", e => {
    e.preventDefault();
    const text = msg.value.trim(); if (!text) return;
    const m = { who: ME, text, time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) };
    history.push(m); save(); line(m);
    msg.value = "";
  });

  document.getElementById("chatClear").addEventListener("click", () => { history = []; save(); render(); });

  render();
})();
