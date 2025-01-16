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

  fadeElements.forEach((element) => {
    observer.observe(element);
  });

  priceElements.forEach((element) => {
    observer.observe(element);
  });
}
