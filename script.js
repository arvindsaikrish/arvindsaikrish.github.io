(() => {
  // Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Subtle entrance animation for sections
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Highlight active navigation link on scroll
  const sections = Array.from(document.querySelectorAll("main section[id]")).filter(
    (s) => s.id !== "top"
  );
  const navLinks = Array.from(document.querySelectorAll(".site-nav a"));

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 110;
    let activeId = "";
    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        activeId = section.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // Copy BibTeX to clipboard
  document.querySelectorAll(".copy-bib-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const bib = btn.dataset.bibtex || "";
      if (!bib) return;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(bib);
        } else {
          const area = document.createElement("textarea");
          area.value = bib;
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          document.body.removeChild(area);
        }

        const original = btn.textContent;
        btn.textContent = "Copied BibTeX";
        window.setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      } catch {
        btn.textContent = "Copy failed";
        window.setTimeout(() => {
          btn.textContent = "Copy BibTeX";
        }, 1800);
      }
    });
  });
})();
