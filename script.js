const menuButton = document.getElementById("menuButton");
const sideNav = document.getElementById("sideNav");
const navLinks = document.querySelectorAll(".side-nav a");

function closeMenu() {
  sideNav.classList.remove("open");
  menuButton.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const isOpen = sideNav.classList.toggle("open");
  menuButton.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach(link => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", event => {
  const isClickInsideMenu = sideNav.contains(event.target);
  const isClickButton = menuButton.contains(event.target);

  if (!isClickInsideMenu && !isClickButton) {
    closeMenu();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

/* スクロール進捗バー */
const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;

  scrollProgress.style.width = `${progress}%`;
});

/* パララックス */
const heroVisual = document.querySelector(".hero-visual");

window.addEventListener("scroll", () => {
  if (!heroVisual) return;

  const y = window.scrollY;
  heroVisual.style.transform = `translateY(${y * 0.08}px)`;
});

/* 高度なスライドアニメーション */
const animatedItems = document.querySelectorAll(
  ".section-title, .card, .group-card, .hero-card, .hero-visual"
);

animatedItems.forEach((item, index) => {
  item.classList.remove("fade-up");

  if (item.classList.contains("section-title")) {
    item.classList.add("slide-left");
  } else if (item.classList.contains("hero-visual")) {
    item.classList.add("slide-right");
  } else {
    item.classList.add("slide-up");
  }

  item.classList.add("stagger-item");
  item.style.setProperty("--delay", `${Math.min(index * 0.04, 0.28)}s`);
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.18,
  rootMargin: "0px 0px -8% 0px"
});

animatedItems.forEach(item => {
  observer.observe(item);
});

/* 現在見ているセクションに応じてナビをハイライト */
const sections = document.querySelectorAll("main section");
const sideNavLinks = document.querySelectorAll(".side-nav a");

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute("id");

      sideNavLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${id}`
        );
      });
    }
  });
}, {
  threshold: 0.45
});

sections.forEach(section => {
  sectionObserver.observe(section);
});