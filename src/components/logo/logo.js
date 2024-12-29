import { addIcon } from "../../scripts/sprite";

export async function initLogo(containerSelector) {
  try {
    const response = await fetch(new URL("./logo.html", import.meta.url));
    const html = await response.text();

    const container = document.querySelector(containerSelector);
    if (container) {
      container.innerHTML = html;

      const logoDiv = container.querySelector(".logo");
      if (logoDiv) {
        const logoIcon = addIcon("moeosbb", "logo");
        if (logoIcon) {
          logoDiv.insertBefore(logoIcon, logoDiv.firstChild);
        }
      }
    }
  } catch (error) {
    console.error("Error initializing logo:", error);
  }
}
