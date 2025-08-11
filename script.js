document.addEventListener("DOMContentLoaded", function(){
    const newsContainer = document.getElementById("news-container");
    fetch("news.json")
        .then(response => response.json())
        .then(data => {
            data.forEach(noticia => {
                const div = document.createElement("div");
                div.classList.add("alert", "alert-info");
                div.textContent = noticia.titulo + " - " + noticia.fecha;
                newsContainer.appendChild(div);
            });
        });

    document.getElementById("contact-form").addEventListener("submit", function(e){
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === "") {
            alert("Por favor, ingresa tu nombre.");
            return;
        }

        if (email === "") {
            alert("Por favor, ingresa tu correo electrónico.");
            return;
        }

        if (!emailRegex.test(email)) {
            alert("Por favor, ingresa un correo electrónico válido.");
            return;
        }

        if (message === "") {
            alert("Por favor, ingresa tu mensaje.");
            return;
        }

        alert("Mensaje enviado correctamente!");
        this.reset();
    });
});
