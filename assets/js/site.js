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
      if (!synth) {
        btn.textContent = "ఈ పరికరంలో వినిపించలేం";
        return;
      }
      synth.cancel();
      const utter = new SpeechSynthesisUtterance(btn.getAttribute("data-speak") || "");
      utter.lang = btn.getAttribute("data-lang") || "te-IN";
      utter.rate = 0.88;
      synth.speak(utter);
    });
  });
})();
