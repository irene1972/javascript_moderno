(() => {
    document.addEventListener('DOMContentLoaded', () => {
        setInterval(() => {
            const datos=calcularDatos();
            pintarEnHTML(datos);
        }, 1000);
    })

    console.log(calcularDatos());

    function calcularDatos() {
        const fechaET = new Date("2026-03-06T18:30:00-05:00");
        const ahora=new Date();
        const resta=fechaET-ahora;
        let datos={};

        const days=Math.floor(resta/(1000*60*60*24));
        const hours=Math.floor(resta/(1000*60*60)) - (days*24);
        const minutes=Math.floor(resta/(1000*60)) - (days*24*60) - (hours*60);
        const seconds=Math.floor(resta/(1000)) - (days*24*60*60) - (hours*60*60) - (minutes*60);

        if(resta<=0){
            const botonDom=document.querySelector('form button');
            botonDom.setAttribute('disabled',true);
        }
        
        datos={
            days:(days<=0) ? 0 : days,
            hours:(hours<=0) ? 0 : hours,
            minutes:(minutes<=0) ? 0 : minutes,
            seconds:(seconds<=0) ? 0 : seconds
        }

        return datos;
    }

    function pintarEnHTML(datos){

        const arraySpans=document.querySelectorAll('#countdown span');
        arraySpans.forEach(span=>{
            const nombre=span.getAttribute('id');
            span.textContent=datos[nombre];
        });
    }

})()