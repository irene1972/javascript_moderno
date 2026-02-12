(() => {
    document.addEventListener('DOMContentLoaded', () => {
        let cart = [];
        const arrayButtons = document.querySelectorAll('.btn-add-cart');
        const divCarrito = document.querySelector('.cart-products');
        const divResults = document.querySelector('.results-cart');
        const h2Subtotal=document.querySelector('h2.subtotal');

        arrayButtons.forEach(boton => {
            boton.onclick = (e) => {
                const id = e.target.getAttribute('data-id');
                const encontrado = cart.find(elem => elem.id === id);
                if (encontrado) {
                    agregarCantidad(id);
                    showCart();

                } else {
                    agregarPrimerProd(boton);
                    showCart();
                }
            };

        });

        function showCart() {
            divCarrito.classList.add('show');
            divResults.innerHTML = '';
            cart.forEach(elem => {
                divResults.innerHTML += `
                <div class="elemento">
                    <img src="${elem.url}" alt="imagen producto">
                    <div class="parte2">
                        <div class="cart-items">
                            <h2>${elem.title}</h2>
                            <h3>${elem.precio} €</h3>
                            <h4>cantidad: ${elem.cantidad}</h4>
                        </div>
                    </div>
                </div>
                `;
            });
            const initialValue = 0;
            const valorAcum = cart.reduce(
                (accumulator, currentElem) => accumulator + (currentElem.cantidad*currentElem.precio),
                initialValue,
            );
            h2Subtotal.textContent=valorAcum + ' €';
        }

        function agregarCantidad(id) {
            cart = cart.map(elem => {
                if (elem.id === id) {
                    elem.cantidad += 1;
                    return elem;
                }
                return elem;
            })
        }

        function agregarPrimerProd(boton) {
            const id = boton.getAttribute('data-id');
            const title = boton.parentElement.querySelector('p.title').textContent;
            const url = boton.parentElement.querySelector('img').src;
            const precio = boton.parentElement.querySelector('span').textContent;

            cart.push({
                id,
                title,
                url,
                cantidad: 1,
                precio
            });
        }

    });
})()
