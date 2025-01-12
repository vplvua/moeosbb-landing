import { addIcon } from "../../scripts/sprite";

export async function initHome() {
  try {
    const response = await fetch(new URL("./home.html", import.meta.url));
    const html = await response.text();
    document.getElementById("home-container").innerHTML = html;

    const images = document.querySelectorAll("img");
    await Promise.all(
      Array.from(images).map((img) => {
        return new Promise((resolve) => {
          if (img.complete) {
            resolve();
          } else {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          }
        });
      })
    );

    await new Promise((resolve) => setTimeout(resolve, 100));

    const heroImage = document.querySelector(".hero-image-block");

    const maxScale = 1;
    const minScale = 0.8;

    function updateImageScale() {
      if (window.innerWidth < 992) return;

      const scrollProgress = Math.min(
        window.scrollY / (window.innerHeight / 1.75),
        1
      );

      const scale = minScale + (maxScale - minScale) * scrollProgress;

      heroImage.style.transform = `perspective(1200px) scale(${scale})`;
    }

    updateImageScale();

    window.addEventListener("scroll", () => {
      updateImageScale();
    });

    window.addEventListener("resize", updateImageScale);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (
              entry.target.classList.contains("month") ||
              entry.target.classList.contains("year")
            ) {
              if (entry.target.classList.contains("month")) {
                entry.target.classList.add("slide-up-visible");
              } else if (entry.target.classList.contains("year")) {
                entry.target.classList.add("slide-up-visible-delayed");
              }
            } else {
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

    const fadeElements = document.querySelectorAll(
      ".hero-content-block, .pricing-content-block"
    );
    const slideElements = document.querySelectorAll(".month, .year");

    fadeElements.forEach((element) => {
      observer.observe(element);
    });

    slideElements.forEach((element) => {
      observer.observe(element);
    });

    window.addEventListener("beforeunload", () => {
      sessionStorage.setItem("scrollPosition", window.scrollY);
    });

    const scrollPosition = sessionStorage.getItem("scrollPosition");
    if (scrollPosition) {
      window.scrollTo({
        top: parseInt(scrollPosition),
        behavior: "instant",
      });
      sessionStorage.removeItem("scrollPosition");
    }
  } catch (error) {
    console.error("Error loading home:", error);
  }
}
