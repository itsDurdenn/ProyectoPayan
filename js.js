document.addEventListener("DOMContentLoaded", () => {
    const radios = document.querySelectorAll('input[type="radio"]');
    const subtotalRow = document.querySelector("tr:has(.bg-secondary):last-of-type");

    function actualizarPuntaje() {
        const subtotales = [0, 0, 0, 0];

        radios.forEach((radio) => {
            if (radio.checked) {
                const columna = Number(radio.value);
                subtotales[columna]++;
            }
        });

        const puntajesPorColumna = subtotales.map((cantidad, valor) => cantidad * valor);

        puntajesPorColumna.forEach((puntaje, indice) => {
            const celda = document.querySelectorAll(".subtotal td")[indice + 1] ||
                document.querySelectorAll("tr:last-of-type td")[indice + 1];
        });

        const filas = document.querySelectorAll("tbody tr");
        const filaSubtotal = Array.from(filas).find((fila) =>
            fila.textContent.includes("Subtotal por columna")
        );

        if (filaSubtotal) {
            puntajesPorColumna.forEach((puntaje, indice) => {
                filaSubtotal.cells[indice + 1].textContent = puntaje;
            });
        }

        const puntajeTotal = puntajesPorColumna.reduce((total, puntaje) => total + puntaje, 0);
        const filaTotal = Array.from(filas).find((fila) =>
            fila.textContent.includes("PUNTAJE TOTAL")
        );

        if (filaTotal) {
            filaTotal.cells[0].textContent =
                `PUNTAJE TOTAL: ${puntajeTotal}`;
        }
    }

    radios.forEach((radio) => radio.addEventListener("change", actualizarPuntaje));
});
