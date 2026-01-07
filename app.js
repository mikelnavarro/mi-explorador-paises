// 1. Referencias a los elementos del DOM
const boton = document.getElementById("btnBuscar");
const input = document.getElementById("inputPais");
const caja = document.getElementById("resultado");

// 2. Función lógica de búsqueda
async function buscar() {
    const nombre = input.value.trim();

    if (!nombre) return; // Si no hay texto, no hace nada

    try {
        const res = await fetch(`https://restcountries.com/v3.1/name/${nombre}`);

        if (!res.ok) throw new Error("País no encontrado");

        const [pais] = await res.json();

        const capital = pais.capital ? pais.capital[0] : "No tiene";

        caja.innerHTML = `
            <h3>${pais.name.common}</h3>
            <h4>${pais.name.nativeName.spa.official}</h4>
            <img src="${pais.coatOfArms.png}" width="70" alt="Escudo">
            <img src="${pais.flags.png}" width="100" alt="Bandera">
            <p>Población: ${pais.population}</p>
            <p>Capital: ${capital}</p>
        `;
    } catch (err) {
        caja.innerHTML = `<p style="color:red">${err.message}</p>`;
    }
}

// 3. ASIGNACIÓN DEL EVENTO (Sustituye al onclick del HTML)
boton.addEventListener("click", buscar);

// EXTRA: Permitir buscar al pulsar "Enter" (Mejora de accesibilidad NEAE)
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") buscar();
});
