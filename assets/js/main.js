document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.style.scrollBehavior = "smooth";

  if (!document.querySelector(".floating-orb.one")) {
    const orb1 = document.createElement("div");
    orb1.className = "floating-orb one";
    const orb2 = document.createElement("div");
    orb2.className = "floating-orb two";
    document.body.appendChild(orb1);
    document.body.appendChild(orb2);
  }

  const root = document.body;
  const toggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem("tip-theme");

  if (saved === "light") root.classList.add("theme-light");
  if (toggle) {
    const setText = () => {
      toggle.innerHTML = root.classList.contains("theme-light")
        ? '<i class="bi bi-moon-stars"></i> Dark'
        : '<i class="bi bi-brightness-high"></i> Light';
    };
    setText();
    toggle.addEventListener("click", () => {
      root.classList.toggle("theme-light");
      localStorage.setItem("tip-theme", root.classList.contains("theme-light") ? "light" : "dark");
      setText();
    });
  }

  const revealEls = document.querySelectorAll(".reveal");
  revealEls.forEach((el, idx) => {
    const n = (idx % 4) + 1;
    el.classList.add(`stagger-${n}`);
  });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  const utilityNotify = document.getElementById("utilityNotify");
  const utilitySearch = document.getElementById("utilitySearch");
  if (utilityNotify) {
    utilityNotify.addEventListener("click", () => {
      alert("Notification center placeholder: connect live alert feed.");
    });
  }
  if (utilitySearch) {
    utilitySearch.addEventListener("click", () => {
      alert("Global search placeholder: connect command/search modal.");
    });
  }

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const cards = document.querySelectorAll(".surface-card");
    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * 5;
        const rotateX = (0.5 - y) * 5;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }
});
