import sprite from "../assets/svg/sprite.svg";

export const loadSprite = () => {
  return new Promise((resolve, reject) => {
    fetch(sprite)
      .then((response) => response.text())
      .then((svgContent) => {
        const div = document.createElement("div");
        div.style.display = "none";
        div.innerHTML = svgContent;
        document.body.insertBefore(div, document.body.firstChild);
        resolve();
      })
      .catch((error) => {
        console.error("Error loading sprite:", error);
        reject(error);
      });
  });
};

export const addIcon = (iconName, className = "") => {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");

  svg.classList.add("icon");
  if (className) {
    className.split(" ").forEach((cls) => svg.classList.add(cls));
  }

  use.setAttributeNS(
    "http://www.w3.org/1999/xlink",
    "xlink:href",
    `#${iconName}`
  );

  svg.appendChild(use);
  return svg;
};
