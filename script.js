console.log("¡JavaScript conectado a Capibara Style!");
const productos = ["Pulseras", "Llaveros", "Phone straps"];

console.log(productos[0]);
console.log(productos[1]);
console.log(productos[2]);

const pulsera = {
    nombre: "Pulsera Daisy",
    precio: 2500,
    categoria: "Pulseras"
};

console.log(pulsera.nombre);
console.log(pulsera.precio);
console.log(pulsera.categoria);

const catalogo = [
    {
        nombre: "Pulsera Daisy",
        precio: 2500,
        categoria: "Pulseras"
    },
    {
        nombre: "Llavero Argentina",
        precio: 3500,
        categoria: "Llaveros"
    },
    {
        nombre: "Phone strap Coquette",
        precio: 5000,
        categoria: "Phone straps"
    }
];

console.log(catalogo[0].nombre);
console.log(catalogo[1].precio);
console.log(catalogo[2].categoria);

catalogo.forEach(function(producto) {
    console.log(producto.nombre);
});

const mensaje = document.getElementById("mensaje-productos");

mensaje.textContent = "¡Descubrí nuestros accesorios!";

const nuevoParrafo = document.createElement("p");

nuevoParrafo.textContent = "¡Elegí tu accesorio favorito!";

document.getElementById("productos").appendChild(nuevoParrafo);

const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const contenedorDinamico = document.getElementById("productos-dinamicos");

catalogo.forEach(function(producto) {

    const nuevaTarjeta = document.createElement("article");
    nuevaTarjeta.classList.add("tarjeta");

    const tituloProducto = document.createElement("h3");
    tituloProducto.textContent = producto.nombre;

    const precioProducto = document.createElement("p");
    precioProducto.textContent = "Precio: $" + producto.precio;
    const botonComprar = document.createElement("button");

botonComprar.textContent = "Agregar al carrito";
botonComprar.classList.add("boton-carrito");
botonComprar.addEventListener("click", function() {

    const productoExistente = carrito.find(function(item) {
        return item.nombre === producto.nombre;
    });

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
        });
    }

    mostrarCarrito();

});

    nuevaTarjeta.appendChild(tituloProducto);
    nuevaTarjeta.appendChild(precioProducto);
    nuevaTarjeta.appendChild(botonComprar);

    contenedorDinamico.appendChild(nuevaTarjeta);

});

function mostrarCarrito() {

    const listaCarrito = document.getElementById("lista-carrito");

    listaCarrito.innerHTML = "";

    let total = 0;

    carrito.forEach(function(producto, indice) {

    const elemento = document.createElement("li");

   const detalleProducto = document.createElement("span");

detalleProducto.textContent = producto.nombre +
    " - Cantidad: " + producto.cantidad +
    " - $" + (producto.precio * producto.cantidad);

    // Botón para aumentar la cantidad
const botonMas = document.createElement("button");
botonMas.textContent = "+";
botonMas.classList.add("boton-cantidad");

botonMas.addEventListener("click", function() {
    producto.cantidad++;
    mostrarCarrito();
});

// Botón para disminuir la cantidad
const botonMenos = document.createElement("button");
botonMenos.textContent = "-";
botonMenos.classList.add("boton-cantidad");

botonMenos.addEventListener("click", function() {
    if (producto.cantidad > 1) {
        producto.cantidad--;
    } else {
        carrito.splice(indice, 1);
    }

    mostrarCarrito();
});

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.classList.add("boton-eliminar");

    botonEliminar.addEventListener("click", function() {
        carrito.splice(indice, 1);
        mostrarCarrito();
    });

const acciones = document.createElement("div");
acciones.classList.add("acciones-carrito");

acciones.appendChild(botonMenos);
acciones.appendChild(botonMas);
acciones.appendChild(botonEliminar);

elemento.appendChild(detalleProducto);
elemento.appendChild(acciones);

listaCarrito.appendChild(elemento);

    total = total + (producto.precio * producto.cantidad);

});

    document.getElementById("total-carrito").textContent =
        "Total: $" + total;

        localStorage.setItem("carrito", JSON.stringify(carrito));
}

mostrarCarrito();

// Obtener productos desde una API REST

fetch("https://fakestoreapi.com/products")

    .then(function(respuesta) {
        if (!respuesta.ok) {
            throw new Error("No se pudieron obtener los productos");
        }

        return respuesta.json();
    })

    .then(function(productosAPI) {

        console.log("Productos obtenidos de la API:", productosAPI);

const contenedor = document.getElementById("productos-api");

productosAPI.slice(0, 6).forEach(function(producto) {

    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta");

    const imagen = document.createElement("img");
    imagen.src = producto.image;
    imagen.alt = producto.title;

    const titulo = document.createElement("h3");
    titulo.textContent = producto.title;

    const precio = document.createElement("p");
    precio.textContent = "Precio: US$ " + producto.price;

    tarjeta.appendChild(imagen);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(precio);

    contenedor.appendChild(tarjeta);

});

    })

    .catch(function(error) {
        console.error("Error al obtener productos:", error);
    });