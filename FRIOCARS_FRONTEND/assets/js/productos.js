const tabla = document.getElementById("tablaProductos");

let productoEditando = null;


// 🔥 MOSTRAR / OCULTAR FORMULARIO
function mostrarFormulario() {
    const form = document.getElementById("formulario");
    if (form) {
        form.classList.toggle("hidden");
    }
}


// 🔥 CARGAR PRODUCTOS
async function cargarProductos() {
    try {
        const response = await fetch("http://localhost:3000/api/productos");
        const productos = await response.json();

        if (!tabla) return;

        tabla.innerHTML = "";

        productos.forEach(p => {
            const fila = `
                <tr>
                    <td>${p.nombre}</td>
                    <td>${p.precio}</td>
                    <td>${p.stock}</td>
                    <td>${p.categoria}</td>
                    <td>
                        <button onclick="editarProducto(${p.id_producto}, \`${p.nombre}\`, \`${p.descripcion}\`, ${p.precio}, ${p.stock}, \`${p.categoria}\`)">
                            Editar
                        </button>

                        <button onclick="eliminarProducto(${p.id_producto})" class="text-red-600">
                            Eliminar
                        </button>
                    </td>
                </tr>
            `;

            tabla.innerHTML += fila;
        });

    } catch (error) {
        console.error("Error cargando productos", error);
    }
}


// 🔥 EDITAR PRODUCTO
function editarProducto(id, nombre, descripcion, precio, stock, categoria) {

    productoEditando = id;

    document.getElementById("nombre").value = nombre;
    document.getElementById("descripcion").value = descripcion;
    document.getElementById("precio").value = precio;
    document.getElementById("stock").value = stock;
    document.getElementById("categoria").value = categoria;

}


// 🔥 CREAR / ACTUALIZAR
async function crearProducto() {

    const data = {
        nombre: document.getElementById("nombre").value,
        descripcion: document.getElementById("descripcion").value,
        precio: Number(document.getElementById("precio").value),
        stock: Number(document.getElementById("stock").value),
        categoria: document.getElementById("categoria").value
    };

    try {

        if (productoEditando) {

            // 🔥 ACTUALIZAR
            await fetch(`http://localhost:3000/api/productos/${productoEditando}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });

            productoEditando = null;

        } else {

            // 🔥 CREAR
            await fetch("http://localhost:3000/api/productos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });

        }

        // 🔥 LIMPIAR FORMULARIO
        document.getElementById("nombre").value = "";
        document.getElementById("descripcion").value = "";
        document.getElementById("precio").value = "";
        document.getElementById("stock").value = "";
        document.getElementById("categoria").value = "";

        cargarProductos();

    } catch (error) {
        console.error("Error guardando producto", error);
    }
}


// 🔥 ELIMINAR PRODUCTO
async function eliminarProducto(id) {
    try {
        await fetch(`http://localhost:3000/api/productos/${id}`, {
            method: "DELETE"
        });

        cargarProductos();

    } catch (error) {
        console.error("Error eliminando producto", error);
    }
}


// 🔥 INICIAR
if (tabla) {
    cargarProductos();
}