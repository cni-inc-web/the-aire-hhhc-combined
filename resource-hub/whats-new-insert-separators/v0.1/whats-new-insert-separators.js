document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".hub_article-body").forEach((article) => {
    article.querySelectorAll("h2").forEach((heading) => {
      const separator = document.createElement("div");
      separator.className = "hub_heading-separator";
      heading.insertAdjacentElement("afterend", separator);
    });

    article.querySelectorAll("h3").forEach((heading, index) => {
      if (index === 0) return;

      const separator = document.createElement("div");
      separator.className = "hub_section-separator";
      heading.insertAdjacentElement("beforebegin", separator);
    });
  });
});