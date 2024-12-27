import { loadSprite, addIcon } from "../../scripts/sprite";

export async function initHeader() {
  try {
    await loadSprite();

    const response = await fetch(new URL("./header.html", import.meta.url));
    const html = await response.text();
    document.getElementById("header-container").innerHTML = html;

    const headerLogoDiv = document.querySelector(".header-logo .logo");
    if (headerLogoDiv) {
      const logoIcon = addIcon("moeosbb", "logo");
      if (logoIcon) {
        headerLogoDiv.insertBefore(logoIcon, headerLogoDiv.firstChild);
      }
    }

    const burgerMenu = document.querySelector(".burger-menu");
    const mainNav = document.querySelector(".main-nav");
    const body = document.body;
    const siteHeader = document.querySelector(".site-header");

    if (burgerMenu && mainNav) {
      burgerMenu.addEventListener("click", () => {
        burgerMenu.classList.toggle("active");
        mainNav.classList.toggle("active");
        body.classList.toggle("menu-open");
        siteHeader.classList.toggle("menu-open");
      });

      const navLinks = mainNav.querySelectorAll("a");
      navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
          const linkElement = e.currentTarget;
          linkElement.style.backgroundColor = "var(--neutral-02)";

          setTimeout(() => {
            linkElement.style.backgroundColor = "";
            burgerMenu.classList.remove("active");
            mainNav.classList.remove("active");
            body.classList.remove("menu-open");
            siteHeader.classList.remove("menu-open");
          }, 200);
        });
      });

      document.addEventListener("click", (event) => {
        if (
          !event.target.closest(".main-nav") &&
          !event.target.closest(".burger-menu")
        ) {
          burgerMenu.classList.remove("active");
          mainNav.classList.remove("active");
          body.classList.remove("menu-open");
          siteHeader.classList.remove("menu-open");
        }
      });
    }
  } catch (error) {
    console.error("Error loading header:", error);
  }
}
