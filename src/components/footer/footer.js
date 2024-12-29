import { addIcon } from "../../scripts/sprite";
import { initLogo } from "../logo/logo";

export async function initFooter() {
  try {
    const response = await fetch(new URL("./footer.html", import.meta.url));
    const html = await response.text();
    document.getElementById("footer-container").innerHTML = html;

    await initLogo(".footer-content .footer-top");

    const mailIcon = addIcon("mail-solid", "mail-icon");
    const phoneIcon = addIcon("phone-solid", "phone-icon");
    if (mailIcon) {
      document
        .querySelector(".footer-section-right .email")
        .insertBefore(
          mailIcon,
          document.querySelector(".footer-section-right .email").firstChild
        );
    }

    if (phoneIcon) {
      document
        .querySelector(".footer-section-right .phone")
        .insertBefore(
          phoneIcon,
          document.querySelector(".footer-section-right .phone").firstChild
        );
    }

    const currentYear = new Date().getFullYear();
    document.getElementById("current-year").textContent = currentYear;
  } catch (error) {
    console.error("Error loading footer:", error);
  }
}
