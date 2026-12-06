// Update tahun secara otomatis
document.getElementById("year").textContent = new Date().getFullYear();

// Navigasi menu HP
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
    nav.classList.toggle("active");
});

// Tutup menu setelah link diklik
const navLinks = document.querySelectorAll("#nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        nav.classList.remove("active");
    });
});