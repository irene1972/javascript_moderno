(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const formulario = document.querySelector('#formulario');
        const listaTareas = document.querySelector('#lista-tareas');
        const modalEliminar = document.querySelector('#eliminarModal');
        const modalEditar = document.querySelector('#edicionModal');
        const botonConfirmar = document.querySelector('#confirmarEliminar');
        const botonConfirmarEditar = document.querySelector('#guardarEdicion');
        const botonCancelar = document.querySelector('#cancelarEliminar');
        const botonCancelarEditar=document.querySelector('#cancelarEdicion');
        const inputEditar=document.querySelector('#editar-tarea');

        let tareas;

        const tareasLocalStorage = localStorage.getItem('tareas');

        if (!tareasLocalStorage) {
            tareas = [];
        } else {
            tareas = JSON.parse(tareasLocalStorage);
            pintarTareas();
        }

        botonCancelar.addEventListener('click', () => {
            modalEliminar.classList.remove('show');
            modalEliminar.classList.add('modal');

        });

        botonCancelarEditar.addEventListener('click', () => {
            modalEditar.classList.remove('show');
            modalEditar.classList.add('modal');

        });

        formulario.addEventListener('submit', (e) => {
            e.preventDefault();
            const valor = e.target.querySelector('#tarea').value;

            limpiarHTML();

            if (!valor.trim()) {
                return alert('El campo debe contener alguna tarea');
            }

            tareas.push({ id: tareas.length+1, tarea: valor, check: false });
            formulario.reset();
            localStorage.setItem('tareas', JSON.stringify(tareas));
            pintarTareas();
        });

        function pintarTareas() {
            tareas.forEach(tarea => {
                const li = document.createElement('li');
                const divBotones = document.createElement('div');
                const botonEditar = document.createElement('button');
                const botonEliminar = document.createElement('button');
                const p = document.createElement('p');
                const checkbox = document.createElement('input');

                p.textContent = tarea.tarea;
                checkbox.type = 'checkbox';
                checkbox.checked = tarea.check;
                if (checkbox.checked) p.classList.add('tachado');
                botonEditar.textContent = 'Editar';
                botonEliminar.textContent = 'Eliminar';

                botonEditar.onclick=()=>{
                    //modalEditar.classList.remove('modal');
                    modalEditar.classList.add('show');

                    inputEditar.value=tarea.tarea;

                    botonConfirmarEditar.addEventListener('click',()=>{
                        tareas=tareas.map(elem=>{
                            if(elem.id===tarea.id){
                                elem.tarea=inputEditar.value;
                            }
                            return elem;
                            
                        });
                        localStorage.setItem('tareas', JSON.stringify(tareas));
                        location.reload();
                    });
                }

                botonEliminar.onclick = () => {
                    //modalEliminar.classList.remove('modal');
                    modalEliminar.classList.add('show');

                    botonConfirmar.addEventListener('click', () => {
                        tareas=tareas.filter(elem=>elem.id!==tarea.id);                   
                        localStorage.setItem('tareas', JSON.stringify(tareas));
                        location.reload();
                    });
                }

                checkbox.onclick = () => {

                    if (!checkbox.checked) {
                        checkbox.checked = false;
                        tarea.check = false;
                        p.classList.remove('tachado');
                    } else {
                        checkbox.checked = true;
                        tarea.check = true;
                        p.classList.add('tachado');
                    }

                    localStorage.setItem('tareas', JSON.stringify(tareas));
                };

                divBotones.appendChild(botonEditar);
                divBotones.appendChild(botonEliminar);

                li.appendChild(divBotones);
                li.appendChild(p);
                li.appendChild(checkbox);
                listaTareas.appendChild(li);

            });
        }

        function limpiarHTML() {
            listaTareas.innerHTML = '';
        }

    });
})()
