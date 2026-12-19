(function () {
  // Email link, assembled here so the address is not sitting in the markup.
  document.querySelectorAll("a.email").forEach(function (a) {
    var addr = a.dataset.u + "@" + a.dataset.d;
    a.href = "mailto:" + addr;
    a.textContent = addr;
  });

  // A highlighted figure and its note light up together.
  document.querySelectorAll("mark[data-note]").forEach(function (m) {
    var note = document.getElementById(m.dataset.note);
    if (!note) return;
    m.addEventListener("mouseenter", function () { note.classList.add("is-linked"); });
    m.addEventListener("mouseleave", function () { note.classList.remove("is-linked"); });
  });

  // The proposal diagram lights up step by step, once, when it scrolls into view.
  var flow = document.querySelector("[data-flow]");
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (flow && !calm && "IntersectionObserver" in window) {
    var steps = flow.querySelectorAll("li");
    flow.classList.add("is-armed");
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      steps.forEach(function (li, i) {
        setTimeout(function () { li.classList.add("lit"); }, 260 * i);
      });
    }, { threshold: 0.2 });
    io.observe(flow);
  }
})();
