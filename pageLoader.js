const links = document.querySelectorAll("nav a");
const mainContent = document.getElementById("main-content");

// Load page content dynamically
function loadPage(url) {
  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error("Page not found");
      return response.text();
    })
    .then(html => {
      mainContent.innerHTML = html;
      window.scrollTo(0, 0); // scroll to top after load
    })
    .catch(err => {
      mainContent.innerHTML = `<p style="color:red;">Content not found.</p>`;
      console.error(err);
    });
}

// Prevent default link behavior and load content dynamically
links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    // Remove "active" class from all links
    links.forEach(l => l.classList.remove("active"));

    // Add "active" class to clicked link
    link.classList.add("active");

    const url = link.getAttribute("href");
    loadPage(url);
  });
});
