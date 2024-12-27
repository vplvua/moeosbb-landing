import "normalize.css";
import { initHeader } from "../components/header/header";
import { initFooter } from "../components/footer/footer";

// Then initialize components
document.addEventListener("DOMContentLoaded", async () => {
  try {
    await Promise.all([initHeader(), initFooter()]);
  } catch (error) {
    console.error("Error initializing components:", error);
  }
});
