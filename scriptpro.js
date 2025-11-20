function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}
// Smooth scroll pada klik navbar
document.querySelectorAll("nav ul li a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
    });
});
