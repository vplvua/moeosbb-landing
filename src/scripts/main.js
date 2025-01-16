import "normalize.css";
import { loadSprite } from "./sprite";
import { initHeader } from "../components/header/header";
import { initFooter } from "../components/footer/footer";
import { initHome } from "../components/home/home";
import { initAnimations } from "./animations";

document.addEventListener("DOMContentLoaded", async () => {
  try {
    await loadSprite();

    await Promise.all([initHeader(), initFooter(), initHome()]);
    initAnimations();
  } catch (error) {
    console.error("Error initializing components:", error);
  }
});
