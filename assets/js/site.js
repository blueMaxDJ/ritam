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
