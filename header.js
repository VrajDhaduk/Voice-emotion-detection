const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

// Active link change
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".nav a.active")?.classList.remove("active");
    link.classList.add("active");
    navMenu.classList.remove("show");
  });
});
const userProfile = document.getElementById("userProfile");
const dropdown = document.getElementById("userDropdown");
const usernameDisplay = document.getElementById("usernameDisplay");

userProfile.addEventListener("click", () => {
  dropdown.style.display =
    dropdown.style.display === "block" ? "none" : "block";
});

// Login check
const user = localStorage.getItem("user");
if (!user) {
  window.location.href = "login.html";
} else {
  usernameDisplay.innerText = user;
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}
