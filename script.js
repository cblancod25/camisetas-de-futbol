let nombres = [];

const entradaNombre = document.getElementById("nombre");
const botonAgregar = document.getElementById("agregarNombre");
const listaNombres = document.getElementById("listaNombres");

botonAgregar.addEventListener("click", function() {

    let nombre = entradaNombre.value.trim().toLowerCase();

    if (nombre === "") {
        alert("Introduce un nombre");
    }

    else if (!isNaN(Number(nombre))) {
        alert("El nombre no puede ser un número");
    }

    else if (nombres.includes(nombre)) {
        alert("Ese nombre ya está introducido");
    }

    else {

        nombres.push(nombre);
        reiniciarDatos();

        const elemento = document.createElement("li");

        elemento.textContent =
            nombre.charAt(0).toUpperCase() + nombre.slice(1);

        listaNombres.appendChild(elemento);

        entradaNombre.value = "";

    }

});

let camisetas = [];

const listaCamisetas = document.getElementById("listaCamisetas");
const botonGuardarCamisetas = document.getElementById("guardarCamisetas");


let faseCamisetas = false;

botonGuardarCamisetas.addEventListener("click", function() {

    if (nombres.length === 0) {
        alert("Introduce primero los participantes");
        return;
    }

    // GENERAR LOS CAMPOS

    if (!faseCamisetas) {

        listaCamisetas.innerHTML = "";

        nombres.forEach(function(nombre, i) {

            const contenedor = document.createElement("div");

            const etiqueta = document.createElement("label");

            etiqueta.textContent =
                "¿Cuántas camisetas ha pedido " +
                nombre.charAt(0).toUpperCase() + nombre.slice(1) + "?";

            const entrada = document.createElement("input");

            entrada.type = "number";
            entrada.min = "1";
            entrada.step = "1";
            entrada.id = "camisetas" + i;

            contenedor.appendChild(etiqueta);
            contenedor.appendChild(entrada);

            listaCamisetas.appendChild(contenedor);

        });

        faseCamisetas = true;

        botonGuardarCamisetas.textContent = "Guardar cantidades";

        return;

    }

    // GUARDAR LAS CANTIDADES

    let nuevasCamisetas = [];

    for (let i = 0; i < nombres.length; i++) {

        const cantidad = Number(
            document.getElementById("camisetas" + i).value
        );

        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            alert("Introduce una cantidad válida para cada participante");
            return;
        }

        nuevasCamisetas.push(cantidad);

    }

    camisetas = nuevasCamisetas;

    alert("Cantidades guardadas correctamente");

});

let precioPagina = [];
let precioTotal = 0;

const listaPrecios = document.getElementById("listaPrecios");
const botonGuardarPrecios = document.getElementById("guardarPrecios");


let fasePrecios = false;

botonGuardarPrecios.addEventListener("click", function() {

    if (camisetas.length !== nombres.length || nombres.length === 0) {
        alert("Primero debes guardar las cantidades de las camisetas");
        return;
    }

    // GENERAR LOS CAMPOS

    if (!fasePrecios) {

        listaPrecios.innerHTML = "";

        nombres.forEach(function(nombre, i) {

            const contenedor = document.createElement("div");

            const titulo = document.createElement("h3");

            titulo.textContent =
                nombre.charAt(0).toUpperCase() + nombre.slice(1);

            contenedor.appendChild(titulo);

            for (let j = 0; j < camisetas[i]; j++) {

                const etiqueta = document.createElement("label");

                etiqueta.textContent =
                    "Precio de la camiseta " + (j + 1) + ":";

                const entrada = document.createElement("input");

                entrada.type = "number";
                entrada.min = "0.01";
                entrada.step = "0.01";
                entrada.id = "precio" + i + "_" + j;

                contenedor.appendChild(etiqueta);
                contenedor.appendChild(entrada);

            }

            listaPrecios.appendChild(contenedor);

        });

        fasePrecios = true;

        botonGuardarPrecios.textContent = "Confirmar precios";

        return;

    }

    // GUARDAR LOS PRECIOS

    let nuevosPrecios = [];
    let nuevoPrecioTotal = 0;

    for (let i = 0; i < camisetas.length; i++) {

        nuevosPrecios[i] = [];

        for (let j = 0; j < camisetas[i]; j++) {

            const precio = Number(
                document.getElementById("precio" + i + "_" + j).value
            );

            if (!Number.isFinite(precio) || precio < 0.01) {
                alert("Introduce un precio válido para cada camiseta");
                return;
            }

            nuevosPrecios[i][j] = precio;
            nuevoPrecioTotal += precio;

        }

    }

    precioPagina = nuevosPrecios;
    precioTotal = nuevoPrecioTotal;

    document.getElementById("precioTotal").textContent =
        "Precio total según la página: " + precioTotal.toFixed(2) + " €";

    alert("Precios guardados correctamente");

});

let precioRealTotal = 0;

const entradaPrecioReal = document.getElementById("precioRealTotal");
const botonCalcular = document.getElementById("calcularReparto");
const mensajePrecio = document.getElementById("mensajePrecio");

botonCalcular.addEventListener("click", function() {

    precioRealTotal = Number(entradaPrecioReal.value);

    if (precioPagina.length !== nombres.length || nombres.length === 0) {
        alert("Primero debes guardar todos los precios de las camisetas");
        return;
    }

    if (!Number.isFinite(precioRealTotal) || precioRealTotal <= precioTotal) {

        mensajePrecio.textContent =
            "El precio debe ser superior a " +
            precioTotal.toFixed(2) + " €";

        return;

    }

    mensajePrecio.textContent =
        "Precio introducido correctamente. Ya puedes calcular el reparto.";

    calcularImportes();

});

function calcularImportes() {

    const precioRealCentimos = Math.round(precioRealTotal * 100);

    let precioOriginalPersona = [];
    let precioPorPersona = [];
    let restos = [];

    let sumaOriginal = 0;
    let sumaRepartida = 0;

    // CALCULAR EL PRECIO ORIGINAL DE CADA PERSONA

    for (let i = 0; i < camisetas.length; i++) {

        let suma = 0;

        for (let j = 0; j < camisetas[i]; j++) {

            suma += Math.round(precioPagina[i][j] * 100);

        }

        precioOriginalPersona[i] = suma;
        sumaOriginal += suma;

    }

    // CALCULAR LOS IMPORTES EN CÉNTIMOS

    for (let i = 0; i < nombres.length; i++) {

        const importeExacto =
            precioOriginalPersona[i] / sumaOriginal * precioRealCentimos;

        precioPorPersona[i] = Math.floor(importeExacto);

        restos[i] = importeExacto - precioPorPersona[i];

        sumaRepartida += precioPorPersona[i];

    }

    // REPARTIR LOS CÉNTIMOS SOBRANTES

    let centimosRestantes = precioRealCentimos - sumaRepartida;

    let ordenRestos = restos.map(function(resto, i) {
        return { indice: i, resto: resto };
    });

    ordenRestos.sort(function(a, b) {
        return b.resto - a.resto;
    });

    for (let i = 0; i < centimosRestantes; i++) {

        precioPorPersona[ordenRestos[i].indice]++;

    }

    // CONVERTIR LOS CÉNTIMOS A EUROS

    for (let i = 0; i < precioPorPersona.length; i++) {

        precioPorPersona[i] = precioPorPersona[i] / 100;

    }

    mostrarResultados(precioPorPersona);

}

function mostrarResultados(precioPorPersona) {

    const resultados = document.getElementById("resultados");

    resultados.innerHTML = "";

    const titulo = document.createElement("h3");
    titulo.textContent = "Resultados del reparto";

    resultados.appendChild(titulo);

    const tabla = document.createElement("table");

    const cabecera = document.createElement("tr");

    const columnaNombre = document.createElement("th");
    columnaNombre.textContent = "Participante";

    const columnaCamisetas = document.createElement("th");
    columnaCamisetas.textContent = "Camisetas";

    const columnaPrecio = document.createElement("th");
    columnaPrecio.textContent = "Importe";

    cabecera.appendChild(columnaNombre);
    cabecera.appendChild(columnaCamisetas);
    cabecera.appendChild(columnaPrecio);

    tabla.appendChild(cabecera);

    for (let i = 0; i < nombres.length; i++) {

        const fila = document.createElement("tr");

        const nombre = document.createElement("td");
        nombre.textContent =
            nombres[i].charAt(0).toUpperCase() + nombres[i].slice(1);

        const cantidad = document.createElement("td");
        cantidad.textContent = camisetas[i];

        const precio = document.createElement("td");
        precio.textContent = precioPorPersona[i].toFixed(2) + " €";

        fila.appendChild(nombre);
        fila.appendChild(cantidad);
        fila.appendChild(precio);

        tabla.appendChild(fila);

    }

    resultados.appendChild(tabla);

}

function reiniciarDatos() {

    camisetas = [];
    precioPagina = [];
    precioTotal = 0;
    precioRealTotal = 0;
    faseCamisetas = false;
    fasePrecios = false;

    entradaPrecioReal.value = "";
    listaCamisetas.innerHTML = "";
    listaPrecios.innerHTML = "";

    document.getElementById("precioTotal").textContent = "";
    document.getElementById("mensajePrecio").textContent = "";
    document.getElementById("resultados").innerHTML = "";

    botonGuardarCamisetas.textContent = "Confirmar cantidades";
    botonGuardarPrecios.textContent = "Guardar precios";

}