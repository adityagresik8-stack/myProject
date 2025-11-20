document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name && email && message) {
        document.getElementById("status").innerText = "Pesan berhasil dikirim!";
        this.reset(); // kosongkan form
    } else {
        document.getElementById("status").innerText = "Semua form wajib diisi!";
        document.getElementById("status").style.color = "red";
    }
});
