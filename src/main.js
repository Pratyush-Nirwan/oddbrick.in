const BRICKS = {
  tickets: {
    badge: "v0.9.0-beta · AGPL-3.0",
    people: false,
    title: "Tickets by Oddbrick",
    tagline:
      "Self-hosted issue tracking with Kanban boards, calendar views, and fast keyboard shortcuts.",
    bullets: [
      "Kanban and Calendar boards that update live for your whole team",
      "Quick command bar (<code>Ctrl+K</code>) to jump anywhere or search all tickets",
      "File attachments and linked GitHub or GitLab pull requests",
      "Private team access with clear admin, lead, member, and viewer roles",
    ],
    ctaHref: "https://tickets.oddbrick.in/",
    ctaLabel: "Get started",
  },
  hrms: {
    badge: "In Development · AGPL-3.0",
    people: true,
    title: "HRMS by Oddbrick",
    tagline:
      "Self-hosted people operations for onboarding, team directory, leave, attendance, payroll, and expenses.",
    bullets: [
      "Shares your existing company directory and teams with Tickets automatically",
      "Employee profiles, reporting org chart, and quick directory search",
      "Leave requests, holiday calendars, attendance tracking, and payslips",
      "Onboarding checklists, company policies, and asset tracking in one place",
    ],
    ctaHref: null,
    ctaLabel: "In development",
  },
};

// Theme toggle
const themeBtn = document.querySelector("[data-ob-theme-toggle]");

function syncThemeUI() {
  const isDark = document.documentElement.dataset.theme === "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";
  if (themeBtn) {
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
  }
}

syncThemeUI();

themeBtn?.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  if (isDark) {
    delete document.documentElement.dataset.theme;
    localStorage.setItem("ob-theme", "light");
  } else {
    document.documentElement.dataset.theme = "dark";
    localStorage.setItem("ob-theme", "dark");
  }
  syncThemeUI();
});

// Mobile menu toggle
const siteHeader = document.querySelector("[data-ob-header]");
const menuBtn = document.querySelector("[data-ob-menu-toggle]");
const navEl = document.getElementById("ob-primary-nav");

function setMenuOpen(open) {
  if (!siteHeader || !menuBtn) return;
  siteHeader.classList.toggle("is-menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
}

menuBtn?.addEventListener("click", () => {
  const open = siteHeader?.classList.contains("is-menu-open");
  setMenuOpen(!open);
});

navEl?.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => setMenuOpen(false));
});

// Scroll progress bar
const progressBar = document.querySelector("[data-ob-scroll-progress]");
function updateScrollProgress() {
  if (!progressBar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  progressBar.style.transform = `scaleX(${ratio})`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

// Reveal observer
const revealNodes = document.querySelectorAll("[data-ob-reveal]");
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12 }
);
revealNodes.forEach((node) => observer.observe(node));

// Manifesto word lighting
const manifesto = document.querySelector("[data-ob-manifesto]");
if (manifesto) {
  const words = [...manifesto.querySelectorAll("[data-m-word]")];
  const mObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        words.forEach((w, i) => {
          setTimeout(() => w.classList.add("is-lit"), i * 70);
        });
        mObserver.disconnect();
      }
    },
    { threshold: 0.35 }
  );
  mObserver.observe(manifesto);
}

// Brick selection
const brickTabs = [...document.querySelectorAll("[data-brick-id]")];
const brickFrame = document.querySelector("[data-brick-frame]");
const specPanel = document.querySelector("[data-ob-spec-panel]");
const specBadge = document.querySelector("[data-spec-badge]");
const specTitle = document.querySelector("[data-spec-title]");
const specTagline = document.querySelector("[data-spec-tagline]");
const specList = document.querySelector("[data-spec-list]");
const specActions = document.querySelector("[data-spec-actions]");

function positionBrickFrame(tab, isPeople) {
  if (!brickFrame || !tab) return;
  const pad = 3;
  brickFrame.style.width = `${tab.offsetWidth + pad * 2}px`;
  brickFrame.style.height = `${tab.offsetHeight + pad * 2}px`;
  brickFrame.style.transform = `translate3d(${tab.offsetLeft - pad}px, ${tab.offsetTop - pad}px, 0)`;
  brickFrame.classList.toggle("is-people", Boolean(isPeople));
  brickFrame.classList.add("is-ready");
}

function selectBrick(id) {
  const data = BRICKS[id];
  if (!data) return;

  let activeTab = null;
  brickTabs.forEach((tab) => {
    const active = tab.dataset.brickId === id;
    tab.classList.toggle("is-selected", active);
    tab.setAttribute("aria-selected", String(active));
    if (active) {
      activeTab = tab;
      if (specPanel) specPanel.setAttribute("aria-labelledby", tab.id);
    }
  });

  positionBrickFrame(activeTab, data.people);

  if (specBadge) {
    specBadge.textContent = data.badge;
    specBadge.classList.toggle("is-people", data.people);
  }
  if (specTitle) specTitle.textContent = data.title;
  if (specTagline) specTagline.textContent = data.tagline;
  if (specList) {
    specList.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join("");
  }
  if (specActions) {
    specActions.innerHTML = data.ctaHref
      ? `<a class="ob-btn ob-btn-primary ob-btn-sm" href="${data.ctaHref}" target="_blank" rel="noopener noreferrer"><span>${data.ctaLabel}</span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10" /></svg></a>`
      : `<span class="ob-btn ob-btn-secondary ob-btn-sm is-disabled" aria-disabled="true">${data.ctaLabel}</span>`;
  }
}

const initialTab = brickTabs.find((t) => t.classList.contains("is-selected")) || brickTabs[0];
if (initialTab) {
  requestAnimationFrame(() => positionBrickFrame(initialTab, BRICKS[initialTab.dataset.brickId]?.people));
}

window.addEventListener("resize", () => {
  const current = brickTabs.find((t) => t.classList.contains("is-selected"));
  if (current) positionBrickFrame(current, BRICKS[current.dataset.brickId]?.people);
});

brickTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectBrick(tab.dataset.brickId));
  tab.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const nextIndex = (index + (e.key === "ArrowRight" ? 1 : -1) + brickTabs.length) % brickTabs.length;
      brickTabs[nextIndex].focus();
      selectBrick(brickTabs[nextIndex].dataset.brickId);
    }
  });
});
