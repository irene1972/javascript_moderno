(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const prestamoInput = document.querySelector('#principal');
        const interesInput = document.querySelector('#interest');
        const tiempoInput = document.querySelector('#term');
        const arrayErrorsSmall = document.querySelectorAll('.errorMessage');
        const botonCalcular = document.querySelector('#calculate-button');
        const botonReset = document.querySelector('#reset');
        const hPagosMensuales = document.querySelector('#monthlyPayments');
        const hTotal = document.querySelector('#totalPrincipalPaid');
        const hIntereses = document.querySelector('#totalInterestPaid');
        const tabla = document.querySelector('table');

        let valor = 0;

        prestamoInput.addEventListener('focusout', (e) => validarCampo(e, e.target.value, e.target.id));
        interesInput.addEventListener('focusout', (e) => validarCampo(e, e.target.value, e.target.id));
        tiempoInput.addEventListener('focusout', (e) => validarCampo(e, e.target.value, e.target.id));

        prestamoInput.addEventListener('keyup', (e) => {
            valor = e.target.value;
            e.target.value = new Intl.NumberFormat('es-ES').format(valor);
        });

        botonCalcular.addEventListener('click', (e) => calcular(e));
        botonReset.addEventListener('click', () => {
            location.reload();
        });

        function validarCampo(e, valor, referencia) {
            const mensaje = 'El campo debe ser numérico';

            if (isNaN(valor)) {
                switch (referencia) {
                    case 'principal':
                        arrayErrorsSmall[0].textContent = mensaje;
                        return false;
                    case 'interest':
                        arrayErrorsSmall[1].textContent = mensaje;
                        return false;
                    case 'term':
                        arrayErrorsSmall[2].textContent = mensaje;
                        return false;
                }
            }
            return true;
        }

        function calcular(e) {
            e.preventDefault();

            if (!validarCampo(e, valor, prestamoInput.id)) {
                console.log('El campo prestamo debe ser numérico');
                return;
            }
            if (!validarCampo(e, interesInput.value, interesInput.id)) {
                console.log('El campo interés debe ser numérico');
                return;
            }
            if (!validarCampo(e, tiempoInput.value, tiempoInput.id)) {
                console.log('El campo tiempo debe ser numérico');
                return;
            }

            const prestamo = valor;
            const intereses = (interesInput.value / 100) * valor;
            const total = prestamo + intereses;
            const pagoMensual = total / tiempoInput.value;

            hPagosMensuales.textContent = new Intl.NumberFormat('es-ES').format(pagoMensual) + ' €';
            hTotal.textContent = new Intl.NumberFormat('es-ES').format(total) + ' €';
            hIntereses.textContent = new Intl.NumberFormat('es-ES').format(intereses) + ' €';

            prestamoInput.value = new Intl.NumberFormat('es-ES').format(prestamo);

            pintarTabla(prestamo, intereses, total, pagoMensual);
        }

        function pintarTabla(prestamo, intereses, total, pagoMensual) {
            
            for (let i = 0; i < tiempoInput.value; i++) {
                const tr = document.createElement('tr');
                const td1 = document.createElement('td');
                td1.textContent = i;
                const td2 = document.createElement('td');
                td2.textContent = pagoMensual;
                const td3 = document.createElement('td');
                td3.textContent = 0;
                const td4 = document.createElement('td');
                td4.textContent = 0;
                const td5 = document.createElement('td');
                td5.textContent = intereses;
                const td6 = document.createElement('td');
                td6.textContent = prestamo;

                tr.appendChild(td1);
                tr.appendChild(td2);
                tr.appendChild(td3);
                tr.appendChild(td4);
                tr.appendChild(td5);
                tr.appendChild(td6);

                tabla.appendChild(tr);
            }
        }
    });
})()