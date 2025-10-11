document.addEventListener("DOMContentLoaded", () => {
    const playLinks = document.querySelectorAll(".play-link");

    playLinks.forEach(link => {
      link.addEventListener("click", (e) => {
        // Show loader instantly on click
        document.getElementById("loading").style.display = "flex";
      });
    });

    // Prevent loader from showing on back/forward navigation
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) {
        document.getElementById("loading").style.display = "none";
      }
    });
  });