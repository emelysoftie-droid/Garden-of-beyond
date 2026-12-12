
<script>
const botonEntrar = document.getElementById("entrar");
const personajes = document.getElementById("personajes");
const detalle = document.getElementById("detalle");
const cartaElegida = document.getElementById("carta-elegida");
const nombre = document.getElementById("detalle-nombre");
const texto = document.getElementById("detalle-texto");
const volver = document.getElementById("volver");

// Entrar a la galería
botonEntrar.onclick = function() {
    document.getElementById("portada").style.display = "none";
    personajes.style.display = "flex";
};

// Abrir la ficha de un personaje
document.querySelectorAll(".tarjeta").forEach(function(tarjeta) {
    tarjeta.onclick = function() {
        const id = tarjeta.alt.toLowerCase();
        const personaje = datos[id];

        if (!personaje) {
            console.log("No se encontró el personaje:", id);
            return;
        }

        cartaElegida.innerHTML = "";

        const imagen = document.createElement("img");
        imagen.src = tarjeta.src;
        imagen.alt = personaje.nombre;
        imagen.className = "tarjeta-grande";

        cartaElegida.appendChild(imagen);

        nombre.textContent = personaje.nombre;
        texto.textContent = personaje.descripcion;

        personajes.style.display = "none";
        detalle.style.display = "flex";
    };
});

// Volver a la galería
volver.onclick = function() {
    detalle.style.display = "none";
    personajes.style.display = "flex";
};
</script>

