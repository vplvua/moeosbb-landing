export async function initHome() {
  try {
    const response = await fetch(new URL("./home.html", import.meta.url));
    const html = await response.text();
    document.getElementById("home-container").innerHTML = html;
  } catch (error) {
    console.error("Error loading home:", error);
  }
}
