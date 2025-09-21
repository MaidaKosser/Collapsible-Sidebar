const logo = document.getElementById("logo");
const sidebar = document.getElementById("sidebar");

logo.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
});
