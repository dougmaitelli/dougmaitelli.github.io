export default function (config) {
  config.addPassthroughCopy("portfolio/src/assets");
  config.addPassthroughCopy("portfolio/src/screenshots");
  return {
    dir: { input: "portfolio/src", output: "out/portfolio" },
    pathPrefix: "/portfolio/",
  };
}
