document.addEventListener("DOMContentLoaded", () => {
    const wrapper = document.querySelector(".content-wrapper, .Body-container");
    const fadeItems = document.querySelectorAll(".fade-item, .gallery-item");
    const footer = document.querySelector("footer");
  
    // Animate wrapper (main section)
    if (wrapper) {
      wrapper.classList.add("fade-in");
      setTimeout(() => wrapper.classList.add("show"), 150);
  
      // Animate items one by one
      fadeItems.forEach((item, index) => {
        item.classList.add("fade-in");
        setTimeout(() => item.classList.add("show"), 300 + index * 150);
      });
    }
  
    // Animate footer
    if (footer) {
      footer.classList.add("pop");
      setTimeout(() => footer.classList.add("show"), 1000);
    }
  
    // Page transition when clicking nav links
    const navLinks = document.querySelectorAll(".nav_links a");
    navLinks.forEach(link => {
      link.addEventListener("click", e => {
        const href = link.getAttribute("href");
        const container = document.querySelector(".content-wrapper, .Body-container");
  
        if (container && href) {
          e.preventDefault();
          container.classList.remove("show");
          fadeItems.forEach(i => i.classList.remove("show"));
  
          // Small delay before navigating
          setTimeout(() => {
            window.location.href = href;
          }, 400);
        }
      });
    });
  });
  