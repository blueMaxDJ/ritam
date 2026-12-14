(function () {
  const page = location.pathname.split("/").filter(Boolean).pop() || "index.html";
  const key = "ritam-seen";
  let seen = {};
  try {
    seen = JSON.parse(localStorage.getItem(key) || "{}");
  } catch (err) {
    seen = {};
  }
  if (page !== "index.html") {
    seen[page] = true;
    try {
      localStorage.setItem(key, JSON.stringify(seen));
    } catch (err) {
      /* private mode */
    }
  }
  document.querySelectorAll("[data-seen]").forEach((el) => {
    if (seen[el.getAttribute("data-seen")]) el.dataset.visited = "yes";
  });

  let audio;
  document.querySelectorAll("[data-tones]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!audio) audio = new AudioContext();
      if (audio.state !== "running") await audio.resume();
      const now = audio.currentTime;

      function tone(hz, start, duration, peak, attack = 0) {
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = hz;
        if (attack) {
          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.linearRampToValueAtTime(peak, start + attack);
        } else {
          gain.gain.setValueAtTime(peak, start);
        }
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        oscillator.connect(gain).connect(audio.destination);
        oscillator.start(start);
        oscillator.stop(start + duration);
      }

      if (btn.dataset.tones === "om") {
        [196, 247, 294].forEach((hz, index) => {
          tone(hz, now + index * (0.45 + 0.12), 0.45, 0.08, 0.02);
        });
      } else if (btn.dataset.tones === "bell") {
        tone(523, now, 1.2, 0.12);
        tone(784, now, 1.2, 0.06);
      }
    });
  });

  const synth = window.speechSynthesis;
  document.querySelectorAll("[data-speak]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pageLang = document.documentElement.lang || "te";
      const noVoice = {
        te: "ఈ పరికరంలో వినిపించలేం",
        en: "This device cannot speak this line",
        hi: "यह उपकरण इस पंक्ति को सुना नहीं सकता"
      };
      if (!synth) {
        btn.textContent = noVoice[pageLang] || noVoice.en;
        return;
      }
      synth.cancel();
      const utter = new SpeechSynthesisUtterance(btn.getAttribute("data-speak") || "");
      const fallbackLang = pageLang === "hi" ? "hi-IN" : pageLang === "en" ? "en-IN" : "te-IN";
      utter.lang = btn.getAttribute("data-lang") || fallbackLang;
      utter.rate = 0.88;
      synth.speak(utter);
    });
  });
})();
