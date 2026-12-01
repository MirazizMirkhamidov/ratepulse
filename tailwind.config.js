/** Tailwind scans index.html (markup and the class names in its script) and builds only the classes it finds. */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      boxShadow: { xs: "0 1px 2px 0 rgb(15 23 42 / 0.05)" },
    },
  },
  plugins: [],
};
