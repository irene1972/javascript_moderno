(() => {

    document.addEventListener('DOMContentLoaded', () => {
        const navBarToggle = document.querySelector('#navbar-toggle');
        const botonesLogin = document.querySelectorAll('#login-register');

        navBarToggle.addEventListener('click', abrirMenu);

        botonesLogin.forEach(boton => {
            boton.addEventListener('click', e => abrirModal(e));
        });

        const paginaActual = window.location.pathname.split('/').pop() || 'index.html';

        // navbar original
        document.querySelectorAll('#main-nav a').forEach(a => {
            if (a.getAttribute('href') === paginaActual) {
                a.classList.add('active');
            }
        });

        const currentYear=document.querySelector('#date');
        currentYear.textContent=new Date().getFullYear();


    });

    function abrirMenu() {
        if (document.querySelector('div.menu')) {
            document.querySelector('div.menu').remove();
            return;
        }
        const main = document.querySelector('main');
        const divMenu = document.createElement('div');
        divMenu.classList.add('menu');
        divMenu.innerHTML = `<ul>
                                <li><a id="index" href="index.html">Home</a></li>
                                <li><a id="acercade" href="acercade.html">Acerca de</a></li>
                                <li><a id="servicios" href="servicios.html">Servicios</a></li>
                                <li><a id="contacto" href="contacto.html">Contacto</a></li>
                                <li><a href="#" id="login-register"><i class="fa-regular fa-user"></i> Login/Registrarse</a></li>
                            </ul>`;
        main.prepend(divMenu);

        const paginaActual = window.location.pathname.split('/').pop() || 'index.html';

        // menú móvil creado dinámicamente
        document.querySelectorAll('.menu a').forEach(a => {
            if (a.getAttribute('href') === paginaActual) {
                a.classList.add('active');
            }
        });

        //poner addeventlistener a botones login
        const botonesLogin = document.querySelectorAll('#login-register');

        botonesLogin.forEach(boton => {
            boton.addEventListener('click', abrirModal);
        });

    }

    function abrirModal(e) {
        e.preventDefault();

        const divModal = document.querySelector('.modal');
        const abrir = document.getElementById("login-register");
        const cerrar = document.getElementById("cerrarModal");
        const main= document.querySelector("main");

        if (!divModal.getAttribute('class').includes('hidden')) {
            divModal.classList.add('hidden');
        } else {

            divModal.classList.remove('hidden');
            abrir.addEventListener("click", (e) => {
                e.preventDefault();
            });
            cerrar.addEventListener("click", () => {
                divModal.classList.add('hidden');
            });

            main.addEventListener('click', (event) => {
                if (!event.target.closest('dialog')) {
                    divModal.classList.add('hidden');

                }
            });
        }


    }

})()
