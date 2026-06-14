export function initAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains("month")) {
            entry.target.classList.add("slide-up-visible");
          } else if (entry.target.classList.contains("year")) {
            entry.target.classList.add("slide-up-visible-delayed");
          } else if (entry.target.classList.contains("animate-fade")) {
            entry.target.classList.add("fade-in-visible");
          } else if (entry.target.classList.contains("benefits-list-item")) {
            const items = document.querySelectorAll(".benefits-list-item");
            const index = Array.from(items).indexOf(entry.target);
            entry.target.style.animationDelay = `${index * 0.2}s`;
            entry.target.classList.add("slide-up-benefits");
          } else if (
            entry.target.classList.contains("accountants-benefits-item")
          ) {
            const items = document.querySelectorAll(
              ".accountants-benefits-item"
            );
            const index = Array.from(items).indexOf(entry.target);
            entry.target.style.animationDelay = `${index * 0.2}s`;
            entry.target.classList.add("slide-up-benefits");
          } else if (
            entry.target.classList.contains("residents-cabinet-card")
          ) {
            const items = document.querySelectorAll(".residents-cabinet-card");
            const index = Array.from(items).indexOf(entry.target);
            entry.target.style.animationDelay = `${index * 0.2}s`;
            entry.target.classList.add("slide-up-benefits");
          } else if (entry.target.classList.contains("animate-left")) {
            entry.target.classList.add("slide-from-left");
          } else if (entry.target.classList.contains("animate-right")) {
            entry.target.classList.add("slide-from-right");
          } else if (
            entry.target.classList.contains("numbers-content-section")
          ) {
            const items = document.querySelectorAll(".numbers-content-section");
            const index = Array.from(items).indexOf(entry.target);
            entry.target.style.animationDelay = `${index * 0.2}s`;
            entry.target.classList.add("slide-numbers");
          } else if (entry.target.classList.contains("price")) {
            entry.target.classList.add("slide-up-visible");
          }
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  const fadeElements = document.querySelectorAll(".animate-fade");
  const priceElements = document.querySelectorAll(".month, .year");
  const benefitsItems = document.querySelectorAll(".benefits-list-item");
  const accountantsBenefitsItems = document.querySelectorAll(
    ".accountants-benefits-item"
  );
  const residentsCabinetCards = document.querySelectorAll(
    ".residents-cabinet-card"
  );
  const animateLeftRight = document.querySelectorAll(
    ".animate-left, .animate-right"
  );

  fadeElements.forEach((element) => {
    observer.observe(element);
  });

  priceElements.forEach((element) => {
    observer.observe(element);
  });

  benefitsItems.forEach((element) => {
    observer.observe(element);
  });

  accountantsBenefitsItems.forEach((element) => {
    observer.observe(element);
  });

  residentsCabinetCards.forEach((element) => {
    observer.observe(element);
  });

  animateLeftRight.forEach((element) => {
    observer.observe(element);
  });

  const numbersSections = document.querySelectorAll(".numbers-content-section");
  numbersSections.forEach((element) => {
    observer.observe(element);
  });

  const priceBlocks = document.querySelectorAll(".price");
  priceBlocks.forEach((element) => {
    observer.observe(element);
  });
}
