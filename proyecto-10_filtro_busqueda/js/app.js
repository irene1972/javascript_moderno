import { properties } from './datos.js';

(() => {

    const divContenedor = document.querySelector('.properties-container');
    const divSpinner = document.querySelector('#spinner');
    const selectTipo = document.querySelector('#tipo-inmueble');
    const selectOperacion = document.querySelector('#tipo-operacion');
    const selectPrecioMinimo = document.querySelector('#precio-desde-comprar');
    const selectPrecioMaximo = document.querySelector('#precio-hasta-comprar');
    const selectPrecioMinimoRentar = document.querySelector('#precio-desde-rentar');
    const selectPrecioMaximoRentar = document.querySelector('#precio-hasta-rentar');
    const botonBuscar = document.querySelector('#buscar-btn');
    const botonBorrar = document.querySelector('#borrar-btn');


    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {

            divSpinner.classList.remove('spinner');

            cargarPropiedades(properties);

            const botonDetalles = document.querySelector('a.detalles');

            selectTipo.addEventListener('change', (e) => cargarSeleccionTipo(e));
            selectOperacion.addEventListener('change', (e) => cargarSeleccionOperacion(e, selectTipo.value));
            selectPrecioMinimo.addEventListener('change', (e) => cargarSeleccionPrecioMinimo(e));
            selectPrecioMaximo.addEventListener('change', (e) => cargarSeleccionPrecioMaximo(e, selectPrecioMinimo.value));
            selectPrecioMinimoRentar.addEventListener('change', (e) => cargarSeleccionPrecioMinimo(e));
            selectPrecioMaximoRentar.addEventListener('change', (e) => cargarSeleccionPrecioMaximo(e, selectPrecioMinimoRentar.value));
            botonBuscar.addEventListener('click', buscar);
            botonBorrar.addEventListener('click', () => location.reload());

        }, 2000);
    });

    function cargarPropiedades(properties) {
        const divContador = document.querySelector('#contador');
        divContador.textContent = properties.length;

        if (properties.length === 0) {

            divContenedor.textContent = 'No hay propiedades para los filtros seleccionados';
            return;
        }

        divContenedor.innerHTML = '';

        properties.forEach(property => {
            const div = document.createElement('div');
            //const btn = document.createElement('button');
            const a = document.createElement('a');
            const img = document.createElement('img');
            const p = document.createElement('p');
            const span = document.createElement('span');

            div.classList.add('property');
            a.classList.add('detalles');
            a.textContent = 'Detalles';
            a.href = '#openModal';
            img.setAttribute('data-operacion', property.operacion);
            img.id = property.id;
            img.src = property.imagen;
            img.alt = 'imagen casa';
            p.textContent = property.titulo;
            span.textContent = property.precio;

            a.onclick = (e) => {
                const id = e.target.parentElement.querySelector('img').id;
                const propiedad = properties.filter(prop => prop.id === id);
                document.querySelector('.habitaciones').textContent = propiedad[0].caracteristicas[0];
                document.querySelector('.banos').textContent = propiedad[0].caracteristicas[1];
                document.querySelector('.superficie').textContent = propiedad[0].caracteristicas[2];
            }

            div.appendChild(a);
            div.appendChild(img);
            div.appendChild(p);
            div.appendChild(span);

            divContenedor.appendChild(div);
        });
    }

    function cargarSeleccionTipo(e) {
        const tipo = e.target.value;
        if (!tipo) {
            selectOperacion.value = '';
            cargarPropiedades(properties);
            return;
        }
        const resFilter = properties.filter(prop => prop.tipo === tipo);
        cargarPropiedades(resFilter);
    }

    function cargarSeleccionOperacion(e, tipo = '') {
        const operacion = e.target.value;

        switch (operacion) {
            case 'rentar':
                selectPrecioMinimo.disabled = true;
                selectPrecioMaximo.disabled = true;
                selectPrecioMinimoRentar.disabled = false;
                selectPrecioMaximoRentar.disabled = false;
                break;
            default:
                selectPrecioMinimo.disabled = false;
                selectPrecioMaximo.disabled = false;
                selectPrecioMinimoRentar.disabled = true;
                selectPrecioMaximoRentar.disabled = true;
        }

        if (!tipo && !operacion) {
            cargarPropiedades(properties);
            return;
        }
        if (!tipo) {
            const resFilter = properties;
            const resOperacion = resFilter.filter(prop => prop.operacion === operacion);
            cargarPropiedades(resOperacion);
            return;
        }

        const resFilter = properties.filter(prop => prop.tipo === tipo);
        if (!operacion) {
            cargarPropiedades(resFilter);
            return;
        }
        const resOperacion = resFilter.filter(prop => prop.operacion === operacion);
        cargarPropiedades(resOperacion);

    }

    function cargarSeleccionPrecioMinimo(e) {
        const tipo = selectTipo.value;
        const operacion = selectOperacion.value;
        const precioMinimo = e.target.value;

        if (!tipo && !operacion) {
            const filtrado = properties.filter(prop => prop.precio > precioMinimo);
            cargarPropiedades(filtrado);
            return;
        }
        if (!tipo) {
            const resFilter = properties;
            const resOperacion = resFilter.filter(prop => prop.operacion === operacion);
            const filtrado = resOperacion.filter(prop => prop.precio > precioMinimo);
            cargarPropiedades(filtrado);
            return;
        }

        const resFilter = properties.filter(prop => prop.tipo === tipo);
        if (!operacion) {
            const filtrado = resFilter.filter(prop => prop.precio > precioMinimo);
            cargarPropiedades(filtrado);
            return;
        }
        const resOperacion = resFilter.filter(prop => prop.operacion === operacion);
        const filtrado = resOperacion.filter(prop => prop.precio > precioMinimo);
        cargarPropiedades(filtrado);

    }

    function cargarSeleccionPrecioMaximo(e, precioMinimo) {
        const tipo = selectTipo.value;
        const operacion = selectOperacion.value;
        const precioMaximo = e.target.value;

        if (!tipo && !operacion && !precioMinimo && !precioMaximo) {
            cargarPropiedades(properties);
            return;
        }
        if (!tipo && !operacion && !precioMinimo) {
            const filtrado = properties.filter(prop => prop.precio < precioMaximo);
            cargarPropiedades(filtrado);
            return;
        }
        if (!tipo && !operacion) {
            const filtrado = resOperacion.filter(prop => prop.precio > precioMinimo);
            const filtrado2 = filtrado.filter(prop => prop.precio < precioMaximo);
            cargarPropiedades(filtrado2);
            return;
        }
        if (!tipo) {
            const resFilter = properties;
            const resOperacion = resFilter.filter(prop => prop.operacion === operacion);
            const filtrado = resOperacion.filter(prop => prop.precio > precioMinimo);
            const filtrado2 = filtrado.filter(prop => prop.precio < precioMaximo);
            cargarPropiedades(filtrado2);
            return;
        }

        const resFilter = properties.filter(prop => prop.tipo === tipo);
        if (!operacion) {
            const filtrado = resFilter.filter(prop => prop.precio > precioMinimo);
            const filtrado2 = filtrado.filter(prop => prop.precio < precioMaximo);
            cargarPropiedades(filtrado2);
            return;
        }
        const resOperacion = resFilter.filter(prop => prop.operacion === operacion);
        const filtrado = resOperacion.filter(prop => prop.precio > precioMinimo);
        const filtrado2 = filtrado.filter(prop => prop.precio < precioMaximo);
        cargarPropiedades(filtrado2);
    }

    function buscar() {
        const tipo = selectTipo.value;
        const operacion = selectOperacion.value;
        const precioMinimo = selectPrecioMinimo.value;
        const precioMaximo = selectPrecioMaximo.value;
        const precioMinimoRentar = selectPrecioMinimoRentar.value;
        const precioMaximoRentar = selectPrecioMaximoRentar.value;

        if (!tipo && !operacion && !precioMinimo && !precioMaximo) {
            cargarPropiedades(properties);
            return;
        }
        if (!tipo && !operacion && !precioMinimo) {
            const filtrado = properties.filter(prop => prop.precio < precioMaximo);
            cargarPropiedades(filtrado);
            return;
        }
        if (!tipo && !operacion) {
            const filtrado = resOperacion.filter(prop => prop.precio > precioMinimo);
            const filtrado2 = filtrado.filter(prop => prop.precio < precioMaximo);
            cargarPropiedades(filtrado2);
            return;
        }
        if (!tipo) {
            const resFilter = properties;
            const resOperacion = resFilter.filter(prop => prop.operacion === operacion);
            if (operacion === 'compra') {
                const filtrado = resOperacion.filter(prop => prop.precio > precioMinimo);
                const filtrado2 = filtrado.filter(prop => prop.precio < precioMaximo);
                cargarPropiedades(filtrado2);
                return;
            } else {
                const filtrado = resOperacion.filter(prop => prop.precio > precioMinimoRentar);
                const filtrado2 = filtrado.filter(prop => prop.precio < precioMaximoRentar);
                cargarPropiedades(filtrado2);
                return;
            }

        }

        const resFilter = properties.filter(prop => prop.tipo === tipo);
        if (!operacion) {
            const filtrado = resFilter.filter(prop => prop.precio > precioMinimo);
            const filtrado2 = filtrado.filter(prop => prop.precio < precioMaximo);
            cargarPropiedades(filtrado2);
            return;
        }
        const resOperacion = resFilter.filter(prop => prop.operacion === operacion);
        if (operacion === 'comprar' && precioMinimo && precioMaximo) {
            const filtrado = resOperacion.filter(prop => prop.precio > precioMinimo);
            const filtrado2 = filtrado.filter(prop => prop.precio < precioMaximo);
            cargarPropiedades(filtrado2);
            return;
        } else if (operacion === 'comprar' && precioMinimoRentar && precioMaximoRentar) {
            const filtrado = resOperacion.filter(prop => prop.precio > precioMinimoRentar);
            const filtrado2 = filtrado.filter(prop => prop.precio < precioMaximoRentar);
            cargarPropiedades(filtrado2);
            return
        }
    }
})()