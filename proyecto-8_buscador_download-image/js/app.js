// IMAGE SEARCH APP
(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const searchInput = document.querySelector('#searchInput');
        const resultsDiv = document.querySelector('#results');
        const searchButton = document.querySelector('#searchButton');
        const modal = document.querySelector('#imageModal');
        const imagenModal = document.querySelector('#modalImage');
        const cerrarModal = document.querySelector('.botones .close');
        const downloadButton = document.querySelector('#downloadButton');
        const apikey = '43035243-8e06a913ebedf297ebc74c9b1';
        const url = `https://pixabay.com/api/?key=${apikey}`;

        searchButton.addEventListener('click', (e) => buscarImagenes(e));
        document.addEventListener('keyup', (e) => buscarImagenes(e));

        fetch(`${url}`)
            .then(response => response.json())
            .then(data => {
                const spinner = document.createElement('div');
                spinner.style.display = 'none';
                console.log(data);
                if (data.hits.length === 0) {
                    resultsDiv.textContent = 'No hay resultados';
                    return;
                }
                pintarResultado(data.hits);
            })
            .catch(error => console.log(error));

        async function buscarImagenes(e) {
            const query = searchInput.value;

            if (e.key === 'Enter' || e.target.id === 'searchButton') {
                if (query.length > 3) {

                    //crear spinner
                    const spinner = document.createElement('div');
                    spinner.classList.add('spinner');
                    resultsDiv.appendChild(spinner);

                    //mostrar el spinner durante 5 segundos
                    setTimeout(async () => {
                        const response = await fetch(`${url}&q=${query}`)
                            .then(response => response.json())
                            .then(data => {
                                spinner.style.display = 'none';
                                console.log(data);
                                if (data.hits.length === 0) {
                                    resultsDiv.textContent = 'No hay resultados';
                                    return;
                                }
                                pintarResultado(data.hits, query);
                            })
                            .catch(error => console.log(error));
                    }, 2000);

                } else {
                    resultsDiv.textContent = 'El campo de búsqueda debe contener al menos 3 carácteres';
                    return;
                }
            }
        }

        function pintarResultado(data, busqueda = '') {

            resultsDiv.innerHTML = '';

            data.forEach(imagen => {
                const div = document.createElement('div');
                const p = document.createElement('p');
                const image = document.createElement('img');

                p.textContent = imagen.tags;
                image.src = imagen.userImageURL;
                image.alt = `imagen de ${busqueda}`;

                image.onclick = (e) => {
                    console.log(e.target.src);
                    modal.classList.add('show');
                    imagenModal.src = e.target.src;

                    downloadButton.onclick = () => {
                        const imageUrl = imagen.userImageURL;

                        fetch(imageUrl)
                            .then(response => response.blob())
                            .then(blob => {
                                const a = document.createElement('a');
                                a.href = URL.createObjectURL(blob);
                                const randomName=Math.floor(Math.random()*1000000)+"_n.jpg"
                                a.download = randomName;
                                document.body.appendChild(a);
                                a.click();
                                document.body.removeChild(a);
                            })
                            .catch(error => console.log(error));


                    }

                    cerrarModal.onclick = () => {
                        modal.classList.remove('show');
                    }
                }

                div.appendChild(p);
                div.appendChild(image);

                resultsDiv.appendChild(div);
            });
        }
    });
})()