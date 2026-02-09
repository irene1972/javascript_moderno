(()=>{
    const carrusel=document.querySelector('#carrusel');
    const contenido=document.querySelector('#contenido');
    const botonPrev=document.querySelector('#prev');
    const botonNext=document.querySelector('#next');

    const space=20;

    let width=carrusel.offsetWidth;
    window.addEventListener('resize',()=>{
        width=carrusel.offsetWidth;
    });

    botonNext.addEventListener('click',()=>{
        carrusel.scrollBy(width+space,0);
        if(carrusel.scrollWidth!==0){
            botonPrev.style.display='flex';
        }
        if(carrusel.scrollLeft + width >= contenido.scrollWidth-width-space){
            botonNext.style.display='none';
        }

    })

    botonPrev.addEventListener('click',()=>{
        carrusel.scrollBy(-(width-space),0);
        if(carrusel.scrollLeft-width-space <= 0){
            botonPrev.style.display='none';
        }
        if(carrusel.scrollLeft + width >= !contenido.scrollWidth-width-space){
            botonNext.style.display='flex';
        }
    });
})()