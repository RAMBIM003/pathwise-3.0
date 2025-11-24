// Load footer.html into footer-container
fetch("footer.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("footer-container").innerHTML = data;

    // Load CSS
    let link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "footer.css";
    document.head.appendChild(link);
  });
