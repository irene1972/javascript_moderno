import { mostrarSnackbar,noInternet,internetRestaurado } from "./utilities";

(() => {
    document.addEventListener('DOMContentLoaded', async () => {

        const ciudad = document.querySelector('#cityInput').value;
        const apikey = '';
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&APPID=${apikey}&lang=es`;

        async function obtenerClima() {

            const spinner = document.createElement('div');
            spinner.classList.add('spinner');
            const resultDiv = document.querySelector('.results');
            resultDiv.appendChild(spinner);

            document.querySelector('#cityName').textContent = '';
            document.querySelector('#currentDate').textContent = '';
            document.querySelector('#weatherIcon').className = '';
            document.querySelector('#description').textContent = '';
            document.querySelector('#currentTemp').textContent = '';
            document.querySelector('#minTemp').textContent = '';
            document.querySelector('#maxTemp').textContent = '';

            setTimeout(async () => {
                try {
                    await fetch(url)
                        .then(response => response.json())
                        .then(data => {
                            console.log(data);
                            const nombreCiudad = data.name;
                            const tempActual = kelvinToCelsius(data.main.temp);
                            const icono = data.weather[0].icon;
                            const nombrePais = data.sys.country;
                            const descripcion = data.weather[0].description.charAt(0).toUpperCase()+data.weather[0].description.slice(1);
                            const fechaActual = new Date().toLocaleString('es-ES');//{weekday:'long',month:'long',day:'numeric'}
                            const minTemp = {
                                celsius: kelvinToCelsius(data.main.temp_min),
                                faranhaid: celsiusToFaranhaid(kelvinToCelsius(data.main.temp_min))
                            };
                            const maxTemp = {
                                celsius: kelvinToCelsius(data.main.temp_max),
                                faranhaid: celsiusToFaranhaid(kelvinToCelsius(data.main.temp_max))
                            };

                            document.querySelector('#cityName').textContent = nombreCiudad + ', ' + nombrePais;
                            document.querySelector('#currentDate').textContent = fechaActual;
                            document.querySelector('#weatherIcon').className = 'fas ' + icono + ' fa-5x';
                            document.querySelector('#description').textContent = descripcion;
                            document.querySelector('#currentTemp').textContent = tempActual + ' ºC / ' + celsiusToFaranhaid(tempActual) + ' ºF';
                            document.querySelector('#minTemp').textContent = 'Min: ' + minTemp.celsius + ' ºC / ' + minTemp.faranhaid + ' ºF';
                            document.querySelector('#maxTemp').textContent = 'Max: ' + maxTemp.celsius + ' ºC / ' + maxTemp.faranhaid + ' ºF';

                            spinner.style.display = 'none';

                        })
                        .catch(error => {
                            console.log(error);
                            document.querySelector('#cityName').textContent = 'Se ha producido un error, por favor, vuelve a intentarlo';
                        })
                        .finally(() => {
                            spinner.style.display = 'none';
                        });
                } catch (error) {
                    console.log(error);
                }
            }, 2000);


        }

        function kelvinToCelsius(temp) {
            return Math.round(temp - 273.15);
        }

        function celsiusToFaranhaid(temp) {
            return Math.round((temp * 9 / 5) + 32);
        }

        const boton = document.querySelector('#getWeatherButton');
        const inputCiudad=document.querySelector('#cityInput');

        boton.addEventListener('click', obtenerClima);
        inputCiudad.addEventListener('keyup',(e)=>{
            if(e.key==='Enter') obtenerClima();
            
        });

        window.addEventListener('offline',noInternet);
        window.addEventListener('online',internetRestaurado);

    });
})()