function setExpanded(button, expanded) {
  const answer = document.getElementById(button.getAttribute("aria-controls"));
  button.setAttribute("aria-expanded", String(expanded));
  answer.hidden = !expanded;
}

export async function initFaq() {
  try {
    const response = await fetch(new URL("./faq.html", import.meta.url));
    const html = await response.text();
    const container = document.getElementById("faq-container");
    container.innerHTML = html;

    const buttons = container.querySelectorAll(".faq-question");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const expand = button.getAttribute("aria-expanded") !== "true";
        buttons.forEach((other) => setExpanded(other, false));
        setExpanded(button, expand);
      });
    });
  } catch (error) {
    console.error("Error loading faq:", error);
  }
}
