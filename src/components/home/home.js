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

    initPriceTab();
  } catch (error) {
    console.error("Error loading home:", error);
  }
}

function initPriceTab() {
  const tabButtons = document.querySelectorAll(".price-tab-button");
  const priceNumbers = document.querySelectorAll(".price-number");
  const pricePeriods = document.querySelectorAll(".price-period");
  const yearText = document.querySelector(".year-text");

  function updatePrices(period) {
    priceNumbers.forEach((price) => {
      const value = price.dataset[period];
      price.textContent = `${value}`;
    });

    pricePeriods.forEach((periodElement) => {
      const value = periodElement.getAttribute(`data-${period}`);
      periodElement.textContent = value;
    });

    if (period === "year") {
      yearText.classList.add("visible");
    } else {
      yearText.classList.remove("visible");
    }
  }

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      updatePrices(button.dataset.period);
    });
  });
}
