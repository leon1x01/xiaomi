// formani olish
const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // to'g'ri login
    if (email === "qwerty" && password === "1234") {
        window.location.href = "index.html";
    } else {
        document.getElementById("error").innerText =
        "Email yoki parol noto‘g‘ri!";
    }
});

