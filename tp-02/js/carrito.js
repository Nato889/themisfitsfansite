// carrito de compras

const CLAVE = 'misfits_carrito';

function obtenerCarrito() {
    try {
        return JSON.parse(localStorage.getItem(CLAVE)) || [];
    } catch {
        return [];
    }
}

function guardarCarrito(items) {
    localStorage.setItem(CLAVE, JSON.stringify(items));
}

function agregarItem(id, nombre, precio, img) {
    const carrito = obtenerCarrito();
    const existente = carrito.find(i => i.id === id);
    if (existente) {
        existente.cantidad += 1;
    } else {
        carrito.push({ id, nombre, precio: Number(precio), img, cantidad: 1 });
    }
    guardarCarrito(carrito);
    renderCarrito();
    actualizarContador();
}

function eliminarItem(id) {
    const carrito = obtenerCarrito().filter(i => i.id !== id);
    guardarCarrito(carrito);
    renderCarrito();
    actualizarContador();
}

function calcularTotal() {
    return obtenerCarrito().reduce((acc, i) => acc + i.precio * i.cantidad, 0);
}

function formatearPrecio(n) {
    return n.toLocaleString('es-AR');
}

function renderCarrito() {
    const contenedor = document.getElementById('carritoItems');
    const vacio = document.getElementById('carritoVacio');
    const totalEl = document.getElementById('carritoTotal');
    if (!contenedor) return;

    const carrito = obtenerCarrito();

    // limpiar items anteriores
    Array.from(contenedor.children).forEach(el => {
        if (el.id !== 'carritoVacio') el.remove();
    });

    if (carrito.length === 0) {
        if (vacio) vacio.style.display = 'block';
        if (totalEl) totalEl.textContent = '0';
        return;
    }

    if (vacio) vacio.style.display = 'none';

    carrito.forEach(item => {
        const div = document.createElement('div');
        div.className = 'carrito-item';
        div.innerHTML = `
            <img src="${item.img}" alt="${item.nombre}">
            <div class="flex-grow-1">
                <p class="carrito-item-nombre">${item.nombre}</p>
                <p class="carrito-item-talle">Cant: ${item.cantidad}</p>
                <p class="carrito-item-precio">$${formatearPrecio(item.precio * item.cantidad)}</p>
            </div>
            <button class="btn-eliminar" data-id="${item.id}" aria-label="Eliminar ${item.nombre}">
                <i class="bi bi-x-lg"></i>
            </button>
        `;
        contenedor.appendChild(div);
    });

    if (totalEl) totalEl.textContent = formatearPrecio(calcularTotal());

    // eventos de eliminar
    contenedor.querySelectorAll('.btn-eliminar').forEach(btn => {
        btn.addEventListener('click', () => eliminarItem(btn.dataset.id));
    });
}

function actualizarContador() {
    const total = obtenerCarrito().reduce((acc, i) => acc + i.cantidad, 0);
    document.querySelectorAll('#contador-carrito').forEach(el => {
        el.textContent = total;
        el.classList.toggle('visible', total > 0);
    });
}

// filtros de la tienda
function initFiltros() {
    const grid = document.getElementById('gridProductos');
    if (!grid) return;

    let filtroTipo = 'todos';
    let orden = 'destacados';

    function aplicar() {
        const items = Array.from(grid.querySelectorAll('.producto-item'));

        items.forEach(el => {
            const tipo = el.dataset.tipo;
            const visible = filtroTipo === 'todos' || tipo === filtroTipo;
            el.style.display = visible ? '' : 'none';
        });

        const visibles = items.filter(el => el.style.display !== 'none');

        visibles.sort((a, b) => {
            if (orden === 'precio-asc')  return Number(a.dataset.precio) - Number(b.dataset.precio);
            if (orden === 'precio-desc') return Number(b.dataset.precio) - Number(a.dataset.precio);
            if (orden === 'nombre')      return a.dataset.nombre.localeCompare(b.dataset.nombre);
            return 0;
        });

        visibles.forEach(el => grid.appendChild(el));

        const contador = document.getElementById('contadorProductos');
        if (contador) contador.textContent = visibles.length;
    }

    document.querySelectorAll('.filtro-tipo').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            filtroTipo = btn.dataset.tipo;
            document.getElementById('filtroTipoBtn').textContent = filtroTipo === 'todos' ? 'Tipo' : btn.textContent;
            aplicar();
        });
    });

    document.querySelectorAll('.ordenar-por').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            orden = btn.dataset.orden;
            document.getElementById('ordenarBtn').textContent = btn.textContent;
            aplicar();
        });
    });
}

// galeria del index
function initGaleria() {
    document.querySelectorAll('.galeria-item[data-img]').forEach(el => {
        el.addEventListener('click', e => {
            e.preventDefault();
            const img = document.getElementById('galeriaImgGrande');
            const caption = document.getElementById('galeriaCaptionTexto');
            if (img) { img.src = el.dataset.img; img.alt = el.dataset.caption || ''; }
            if (caption) caption.textContent = el.dataset.caption || '';
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderCarrito();
    actualizarContador();
    initFiltros();
    initGaleria();
});
