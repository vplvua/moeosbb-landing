export async function initFooter() {
  try {
    const response = await fetch(new URL("./footer.html", import.meta.url));
    const html = await response.text();
    document.getElementById("footer-container").innerHTML = html;
  } catch (error) {
    console.error("Error loading footer:", error);
  }
}
