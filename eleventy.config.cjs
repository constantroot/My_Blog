module.exports = function (eleventyConfig) {

  // Copier les ressources statiques
  eleventyConfig.addPassthroughCopy("SRC/css");
  eleventyConfig.addPassthroughCopy("SRC/js");
  eleventyConfig.addPassthroughCopy("SRC/imgs");

  return {
    dir: {
      input: "SRC",
      output: "_site"
    }
  };
};
