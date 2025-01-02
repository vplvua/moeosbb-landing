export async function initHome() {
  try {
    const response = await fetch(new URL("./home.html", import.meta.url));
    const html = await response.text();
    document.getElementById("home-container").innerHTML = html;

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
  } catch (error) {
    console.error("Error loading home:", error);
  }
}
