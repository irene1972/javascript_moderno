(() => {
    document.addEventListener('DOMContentLoaded', () => {
        //mensajeError  //repetirPassword
        const formDom = document.querySelector('form');
        const nombreInput = document.querySelector('#nombre');
        const apellidoInput = document.querySelector('#apellido');
        const telefonoInput = document.querySelector('#telefono');
        const emailInput = document.querySelector('#email');
        const passwordInput = document.querySelector('#password');
        const repetirPasswordInput = document.querySelector('#repetirPassword');

        const arraySpansError = document.querySelectorAll('.mensajeError');

        formDom.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;

            const formulario = e.target;
            const nombre = formulario.querySelector('#nombre').value;
            const apellido = formulario.querySelector('#apellido').value;
            const telefono = formulario.querySelector('#telefono').value;
            const email = formulario.querySelector('#email').value;
            const password = formulario.querySelector('#password').value;
            const repitePassword = formulario.querySelector('#repetirPassword').value;

            if(validarNombre(nombre)===true && validarApellido(apellido)===true && validarTelefono(telefono)===true && validarEmail(email)===true && validarPassword(password)===true && validarRepetirPassword(repitePassword)===true) {
                formulario.submit();
            }

        });

        nombreInput.addEventListener('focusout', (e) => {
            const valor = e.target.value;
            validarNombre(valor);
        });

        apellidoInput.addEventListener('focusout', (e) => {
            const valor = e.target.value;
            validarApellido(valor);
        });

        telefonoInput.addEventListener('focusout', (e) => {
            const valor = e.target.value;
            validarTelefono(valor);
        });

        emailInput.addEventListener('focusout', (e) => {
            const valor = e.target.value;
            validarEmail(valor);
        });

        passwordInput.addEventListener('focusout', (e) => {
            const valor = e.target.value;
            validarPassword(valor);
        });

        repetirPasswordInput.addEventListener('focusout', (e) => {
            const valor = e.target.value;
            validarRepetirPassword(valor);
        });

        function validarNombre(valor) {
            if (!valor || valor.trim().length < 3) return arraySpansError[0].textContent = 'Nombre es requerido';
            arraySpansError[0].textContent = '';
            return true;
        }

        function validarApellido(valor) {
            if (!valor || valor.trim().length < 3) return arraySpansError[1].textContent = 'Apellido es requerido';
            arraySpansError[1].textContent = '';
            return true;
        }

        function validarTelefono(valor) {
            if (!valor) return arraySpansError[2].textContent = 'Teléfono es requerido';
            if (valor.trim().length < 9) return arraySpansError[2].textContent = 'Teléfono no es válido, debe tener al menos 9 dígitos';
            if (typeof (Number(valor)) !== 'number') return arraySpansError[2].textContent = 'Teléfono no es válido, debe ser un campo numérico';
            arraySpansError[2].textContent = '';
            return true;
        }

        function validarEmail(valor) {
            const emailRegex = /^[-\w.%+]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,125}[A-Z]{2,63}$/i;
            if (!valor || valor.trim().length < 3) return arraySpansError[3].textContent = 'Email es requerido';
            if (!emailRegex.test(valor.trim())) return arraySpansError[3].textContent = 'El email NO es válido';
            arraySpansError[3].textContent = '';
            return true;
        }

        function validarPassword(valor) {
            if (!valor) return arraySpansError[4].textContent = 'Password es requerido';
            if (valor.trim().length < 8) return arraySpansError[4].textContent = 'Password no es válido, debe tener al menos 8 dígitos';
            arraySpansError[4].textContent = '';
            return true;
        }
        function validarRepetirPassword(valor) {
            const password = passwordInput.value.trim();
            if (!valor) return arraySpansError[5].textContent = 'Repite Password es requerido';
            if (valor.trim() !== password) return arraySpansError[5].textContent = 'Los passwords deben ser iguales ';
            arraySpansError[5].textContent = '';
            return true;
        }
    });
})()