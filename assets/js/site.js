(() => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("nav-open", !open);
      document.body.classList.toggle("menu-open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    }));
  }

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  } else revealEls.forEach(el => el.classList.add("is-visible"));

  const factsByPage = {
    "home-page": [
      "I bought my first phone with money I made selling snacks at school.",
      "I started singing in 2009 and even had a YouTube channel for my singing videos.",
      "I learned to cook in 2023 — and now it's one of my favorite ways to create."
    ],
    "about-page": [
      "I'm the youngest of five siblings.",
      "I played soccer in seventh and eighth grade.",
      "I was in choir throughout middle and high school.",
      "I have traveled internationally to the Dominican Republic."
    ],
    "leadership-page": [
      "My first job was at Sonic when I was 16.",
      "I was one of the few LET 1 cadets promoted to Sergeant during my first year in JROTC.",
      "I helped raise my niece and three nephews — an experience that taught me a lot about responsibility."
    ],
    "education-page": [
      "SGX3 became a chance to move from learning Python to helping newer participants with their exercises.",
      "I first got involved in Army JROTC during high school, where I discovered an interest in leadership."
    ],
    "skills-page": [
      "I have used Excel for everything from budgets to planning and tracking information.",
      "My web design coursework included both building pages from scratch and repairing code in provided templates.",
      "I used Python and Gurobi in summer 2026 linear optimization coursework."
    ],
    "contact-page": [
      "My favorite color is blue — which may explain the portfolio palette.",
      "I'm not a fan of insects. Spiders are especially not invited."
    ]
  };
  const pageClass = [...document.body.classList].find(c => factsByPage[c]);
  const facts = pageClass ? factsByPage[pageClass] : [];
  const toast = document.querySelector(".fact-toast");
  const close = document.querySelector(".fact-close");
  const factText = document.querySelector(".fact-text");
  let dismissed = false;
  let shown = false;
  if (toast && facts.length && !sessionStorage.getItem("hostick-facts-dismissed")) {
    const showFact = () => {
      if (shown || dismissed) return;
      shown = true;
      const fact = facts[Math.floor(Math.random() * facts.length)];
      factText.textContent = fact;
      toast.classList.add("fact-visible");
      window.setTimeout(() => toast.classList.remove("fact-visible"), 9000);
    };
    const trigger = () => {
      if (window.scrollY > 360) showFact();
    };
    window.addEventListener("scroll", trigger, { passive: true });
    window.setTimeout(() => { if (!shown && window.scrollY > 120) showFact(); }, 11000);
    if (close) close.addEventListener("click", () => {
      dismissed = true;
      toast.classList.remove("fact-visible");
      sessionStorage.setItem("hostick-facts-dismissed", "1");
    });
  }
})();