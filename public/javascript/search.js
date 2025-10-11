// /javascript/search.js
(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const textarea = document.getElementById("SearchBar");
    const textInput = document.querySelector(".search-input");
    const form = document.getElementById("Search");
    const searchBtn = document.querySelector(".menu .flex > button");

    const sections = Array.from(document.querySelectorAll(".trending-section, .carousel-section"));
    const cardNodes = Array.from(document.querySelectorAll(".movie-card, .film-box"));

    if (!textarea && !textInput) return;

    if (!cardNodes.length) return;

    const normalize = (s) => (s || "").toLowerCase().replace(/[\s\W_]+/g, "");

    const cards = cardNodes.map((card) => {
      const parent = card.parentElement;
      const idx = Array.prototype.indexOf.call(parent.children, card);
      const origDisplay = getComputedStyle(card).display || "block";
      const img = card.querySelector("img");
      const origImg = img
        ? {
            width: img.style.width || "",
            height: img.style.height || "",
            objectFit: img.style.objectFit || "",
            maxWidth: img.style.maxWidth || "",
            display: img.style.display || "",
          }
        : null;
      return { card, parent, idx, origDisplay, img, origImg };
    });

    let resultsContainer = document.getElementById("search-results-container");
    if (!resultsContainer) {
      resultsContainer = document.createElement("div");
      resultsContainer.id = "search-results-container";
      Object.assign(resultsContainer.style, {
        display: "none",
        width: "fit-content",   
        maxWidth: "100%",
        boxSizing: "border-box",
        padding: "12px 16px 12px 90px ",
        gap: "12px",
      });
      const firstSection = document.querySelector("section");
      if (firstSection && firstSection.parentNode) {
        firstSection.parentNode.insertBefore(resultsContainer, firstSection);
      } else {
        document.body.insertBefore(resultsContainer, document.body.firstChild);
      }
    }

    const noResultsEl = document.createElement("div");
    noResultsEl.id = "search-no-results";
    noResultsEl.textContent = "No results found";
    Object.assign(noResultsEl.style, {
      color: "#fff",
      padding: "8px 12px",
    });

    function restoreAll() {
      resultsContainer.style.display = "none";
      cards.forEach(({ card, parent, idx, origDisplay, img, origImg }) => {
        if (card.parentElement !== parent) parent.insertBefore(card, parent.children[idx] || null);
        card.style.display = origDisplay;
        card.style.width = "";
        card.style.height = "";
        card.style.flex = "";
        card.style.boxSizing = "";
        card.style.overflow = "";
        if (img && origImg) {
          img.style.width = origImg.width;
          img.style.height = origImg.height;
          img.style.objectFit = origImg.objectFit;
          img.style.maxWidth = origImg.maxWidth;
          img.style.display = origImg.display;
        }
      });
      sections.forEach((s) => (s.style.display = ""));
    }

    function doSearch(raw) {
      const q = normalize(raw);
      if (!q) {
        restoreAll();
        return;
      }

      const matches = [];
      cards.forEach((entry) => {
        const { card, img } = entry;
        const nameAttr = img ? (img.getAttribute("name") || img.getAttribute("alt") || "") : "";
        // ✅ match as soon as typing starts
        if (normalize(nameAttr).startsWith(q)) matches.push(entry);
      });

      // hide all sections completely
      sections.forEach((s) => (s.style.display = "none"));

      // immediately set all cards to professional size (2:3 aspect)
      cards.forEach(({ card, img }) => {
        card.style.width = "250px";
        card.style.height = "375px";
        card.style.flex = "0 0 250px";
        card.style.boxSizing = "border-box";
        card.style.overflow = "hidden";
        if (img) {
          img.style.width = "250px";
          img.style.height = "375px";
          img.style.objectFit = "cover";
          img.style.maxWidth = "250px";
          img.style.display = "block";
        }
      });

      resultsContainer.innerHTML = "";
      resultsContainer.style.display = "flex";
      resultsContainer.style.flexWrap = "wrap";
      resultsContainer.style.gap = "12px";
      resultsContainer.style.alignItems = "flex-start";
      resultsContainer.style.width = "fit-content"; // ✅ container only as wide as cards

      if (matches.length) {
        matches.forEach(({ card, origDisplay }) => {
          card.style.display = origDisplay;
          resultsContainer.appendChild(card);
        });
      } else {
        resultsContainer.appendChild(noResultsEl);
      }
    }

    const getCurrentValue = () =>
      (textarea && textarea.value ? textarea.value : "") || (textInput && textInput.value ? textInput.value : "");

    const runSearch = () => doSearch(getCurrentValue());

    if (textarea) textarea.addEventListener("input", runSearch);
    if (textInput) textInput.addEventListener("input", runSearch);
    if (form) form.addEventListener("submit", (e) => { e.preventDefault(); runSearch(); });
    if (searchBtn) searchBtn.addEventListener("click", (e) => { e.preventDefault(); runSearch(); });
  });
})();
