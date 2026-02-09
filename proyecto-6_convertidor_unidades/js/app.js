(() => {
    document.addEventListener('DOMContentLoaded', () => {
        const botonTmp = document.querySelector('#temperaturaBtn');
        const botonDistancia = document.querySelector('#distanciaBtn');
        const divTpm = document.querySelector('#temperatura');
        const divDistancia = document.querySelector('#distancia');
        const selectTmp = document.querySelector('#conversionType');
        const selectDistancia = document.querySelector('#conversionType2');
        const arrayDivsResultado= document.querySelectorAll('.results');
        const inputTmp=document.querySelector('#temperatureInput');
        const inputDistancia=document.querySelector('#lengthInput');

        inputTmp.addEventListener('keyup',(e)=>convertir(e,selectTmp,inputTmp,0));
        inputDistancia.addEventListener('keyup',(e)=>convertir(e,selectDistancia,inputDistancia,1));

        selectTmp.addEventListener('change', (e) => convertir(e,selectTmp,inputTmp,0));
        selectDistancia.addEventListener('change', (e) => convertir(e,selectDistancia,inputDistancia,1));

        botonTmp.addEventListener('click', () => {
            divTpm.classList.add('show');
            divDistancia.classList.remove('show');
            botonTmp.classList.add('active');
            botonDistancia.classList.remove('active');
        });

        botonDistancia.addEventListener('click', () => {
            divTpm.classList.remove('show');
            divDistancia.classList.add('show');
            botonTmp.classList.remove('active');
            botonDistancia.classList.add('active');
        });

        function convertir(e,refSelector,refInput,tipo) {
            const unidades = refSelector.value;
            const valor = refInput.value;
            const resultado=calcularConversion(valor,unidades);
            if(resultado.error) return alert(resultado.error);
            arrayDivsResultado[tipo].textContent=resultado.mensaje;

        }

        function validarCampo(valor) {
            if(isNaN(+valor)){
                return false;
            }
            return true;
        }
        function calcularConversion(valor, unidades) {
            const resultado = {};
            if (validarCampo(valor)) {
                switch (unidades) {
                    case 'fahrenheit':
                        resultado.mensaje=`${valor} ${unidades} = ${((valor-32)*5)/9} celsius`;
                        break;
                    case 'celcius':
                        resultado.mensaje=`${valor} ${unidades} = ${((valor*9)/5)+32} fahrenheit`;
                        break;
                    case 'milla':
                        resultado.mensaje=`${valor} ${unidades} = ${valor*1.60934} km`;
                        break;
                    case 'kilometro':
                        resultado.mensaje=`${valor} ${unidades}s = ${valor/1.60934} millas`;
                        break;
                    default:
                        resultado.error='Ha habido algún error';
                }
            }else{
                resultado.error='El campo debe ser numérico';
            }
            return resultado;

        }
    })
})()