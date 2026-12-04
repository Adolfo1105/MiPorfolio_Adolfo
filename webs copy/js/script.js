const botonMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('.navbar');

botonMenu.addEventListener('click', function () {
    menu.classList.toggle('active');
});

const btnToggle = document.querySelector('#theme-toggle');
const body = document.querySelector('body');
const header = document.querySelector('header');

// Aplica el tema (claro u oscuro) a la página y actualiza el ícono
function aplicarTema(claro) {
    body.classList.toggle('light-mode', claro);
    header.classList.toggle('light-mode', claro);
    btnToggle.innerHTML = claro
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
}

// Al cargar la página: recupera el tema guardado (si no hay, queda oscuro)
let temaGuardado = null;
try {
    temaGuardado = localStorage.getItem('tema');
} catch (e) {}
aplicarTema(temaGuardado === 'claro');

// Al hacer clic: cambia el tema y lo guarda
btnToggle.addEventListener('click', () => {
    const claro = !body.classList.contains('light-mode');
    aplicarTema(claro);
    try {
        localStorage.setItem('tema', claro ? 'claro' : 'oscuro');
    } catch (e) {}
});
//Service Worker registration
// Verificamos si el navegador admite Service Workers
if ("serviceWorker" in navigator) {

    // Esperamos a que la página termine de cargar
    window.addEventListener("load", () => {

        // Registramos el Service Worker
        navigator.serviceWorker.register("./sw.js")

            // Si se registra correctamente
            .then((registro) => {
                console.log("Service Worker registrado correctamente");
                console.log(registro);
            })

            // Si ocurre algún error
            .catch((error) => {
                console.error("Error al registrar el Service Worker:", error);
            });
    });
}
