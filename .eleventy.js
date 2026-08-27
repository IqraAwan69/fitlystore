const markdownIt = require("markdown-it");

const md = markdownIt({ html: true, breaks: true, linkify: true });

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("admin");

  eleventyConfig.addFilter("markdownify", (content) => {
    if (!content) return "";
    return md.render(content);
  });

  eleventyConfig.addFilter("money", (value) => {
    const amount = Number(value) || 0;
    return `Rs. ${amount.toLocaleString("en-PK")}`;
  });

  eleventyConfig.addLayoutAlias("base", "layouts/base.njk");
  eleventyConfig.addLayoutAlias("page", "layouts/page.njk");

  eleventyConfig.addCollection("products", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/products/*.md")
      .filter((item) => item.data.published !== false)
  );

  eleventyConfig.addCollection("banners", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/banners/*.md")
      .filter((item) => item.data.active !== false)
      .sort((a, b) => (a.data.order || 0) - (b.data.order || 0))
  );

  eleventyConfig.addCollection("faqs", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/faq/*.md")
      .sort((a, b) => (a.data.order || 0) - (b.data.order || 0))
  );

  eleventyConfig.addCollection("pages", (collectionApi) =>
    collectionApi.getFilteredByGlob("src/pages/*.md")
  );

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
  };
};
