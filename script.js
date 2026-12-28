
console.log("D-TECH iniciado correctamente");

// Desplazamiento suave por la página
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const destino = this.getAttribute("href");

        if (destino === "#") {
            event.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
            return;
        }

        const seccion = document.querySelector(destino);

        if (seccion) {
            event.preventDefault();

            seccion.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});
