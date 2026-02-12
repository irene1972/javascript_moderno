import { Carrito } from './Carrito.js';

(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const carritoString = localStorage.getItem('carrito');
        let carrito;
        if (!carritoString) {
            carrito = new Carrito();
        } else {
            const productos = JSON.parse(carritoString).productos;
            carrito = new Carrito(productos);
        }
        console.log(carrito.getCarrito());
        const arrayButtons = document.querySelectorAll('.btn-add-cart');
        const divCarrito = document.querySelector('.cart-products');
        const divResults = document.querySelector('.results-cart');
        const h2Subtotal = document.querySelector('h2.subtotal');
        const pAmount = document.querySelector('.product-amount');
        const linkAmount=document.querySelector('.link-amount');

        pAmount.textContent=carrito.getCarrito().cantTotal;
        linkAmount.addEventListener('click',()=>{
            showCart();
        });

        arrayButtons.forEach(boton => {
            boton.onclick = (e) => {
                const id = e.target.getAttribute('data-id');
                const encontrado = carrito.productos.find(elem => elem.id === id);
                if (encontrado) {
                    //agregarCantidad(id);
                    carrito.agregarCantidad(id);
                    localStorage.setItem('carrito', JSON.stringify(carrito));
                    showCart();

                } else {
                    const id = boton.getAttribute('data-id');
                    const title = boton.parentElement.querySelector('p.title').textContent;
                    const url = boton.parentElement.querySelector('img').src;
                    const precio = boton.parentElement.querySelector('span').textContent;

                    carrito.addNewProd({ id, title, url, cantidad: 1, precio });
                    localStorage.setItem('carrito', JSON.stringify(carrito));
                    //agregarPrimerProd(boton);
                    console.log(carrito);
                    showCart();
                }
            };

        });

        function showCart() {
            pAmount.textContent=carrito.getCarrito().cantTotal;
            divCarrito.classList.add('show');
            divResults.innerHTML = '';
            //cart.forEach(elem => {
            carrito.productos.forEach(elem => {
                divResults.innerHTML += `
                <div class="elemento">
                    <img src="${elem.url}" alt="imagen producto">
                    <div class="parte2">
                        <div class="cart-items">
                            <h2>${elem.title}</h2>
                            <h3>${elem.precio}${carrito.getCarrito().moneda}</h3>
                            <h4>cantidad: ${elem.cantidad}</h4>
                        </div>
                    </div>
                </div>
                `;
            });

            h2Subtotal.textContent = carrito.getCarrito().total + carrito.getCarrito().moneda;
        }


    });
})()
