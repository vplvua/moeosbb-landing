const SVGSpriter = require("svg-sprite");
const path = require("path");
const fs = require("fs");

// Config for sprite
const config = {
  mode: {
    symbol: {
      inline: true,
      sprite: "sprite.svg",
    },
  },
};

// Create new sprite
const spriter = new SVGSpriter(config);

// Read SVG files
const svgDir = path.join(__dirname, "../../svg");
const spriteDir = path.join(__dirname, "../assets/svg");
fs.readdirSync(svgDir).forEach((file) => {
  if (path.extname(file) === ".svg") {
    spriter.add(
      path.join(svgDir, file),
      file,
      fs.readFileSync(path.join(svgDir, file), "utf-8")
    );
  }
});

// Compile sprite
spriter.compile((error, result) => {
  if (error) {
    console.error(error);
    return;
  }

  // Save result
  for (const mode in result) {
    for (const resource in result[mode]) {
      fs.writeFileSync(
        path.join(spriteDir, "sprite.svg"),
        result[mode][resource].contents
      );
    }
  }
});
