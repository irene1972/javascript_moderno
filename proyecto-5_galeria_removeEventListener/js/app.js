(() => {
    const arrayImagenes = document.querySelectorAll('.gallery-item img');
    const modal = document.querySelectorAll('#modal');
    const imagenModal = document.querySelector('#modal img');
    const cerrarModal = document.querySelector('#closeModalBtn');
    const parrModal = document.querySelector('#modal-description');
    const botonNext = document.querySelector('#nextImageBtn');
    const botonPrev = document.querySelector('#prevImageBtn');
    const body = document.querySelector('body');
    const botonDownload = document.querySelector('#downloadImageBtn');
    const botonFacebook= document.querySelector('#facebookShareBtn');
    const botonTwitter= document.querySelector('#twitterShareBtn');
    const botonMasImgs= document.querySelector('#loadMoreBtn');
    const gallery=document.querySelector('.gallery');
    const galleryItems=document.querySelectorAll('.gallery-item');

    let idx = null;
    let nextHandler = null;
    let prevHandler = null;
    const incremento=6;
    let elementosVisibles=incremento;

    cerrarModal.addEventListener('click', cerrarElModal);
    botonFacebook.addEventListener('click',compartirFacebook);
    botonTwitter.addEventListener('click', compartirTwitter);
    document.addEventListener('DOMContentLoaded',mostrarItems);
    botonMasImgs.addEventListener('click',()=>{
        elementosVisibles+=incremento;
        mostrarItems();
    });

    arrayImagenes.forEach(imagen => {
        imagen.addEventListener('click', (e) => abrirImagen(e));
    });

    function abrirImagen(e) {

        const ruta = e.target.src;
        const descripcion = e.target.getAttribute('data-description');
        let imgs = [];

        modal[0].classList.add('visible');
        imagenModal.src = ruta;
        parrModal.textContent = descripcion;
        arrayImagenes.forEach(img => {
            imgs.push({ src: img.src, descripcion: img.getAttribute('data-description') })
        });
        const respuestaFind = imgs.find(element => element.src === ruta);
        const index = imgs.indexOf(respuestaFind);

        nextHandler = (e) => mostrarProximaImagen(e, imgs, index);
        prevHandler = (e) => mostrarAnteriorImagen(e, imgs, index);
        downloadHandler = (e)=>descargarImagen(e,imgs,index);

        botonNext.addEventListener('click', nextHandler);
        botonPrev.addEventListener('click', prevHandler);
        body.addEventListener('click', (e) => {
            if (e.target.id === 'modal') cerrarElModal();
        });

        botonDownload.addEventListener('click', downloadHandler);

    }

    function mostrarProximaImagen(e, imgs, index) {

        if (idx === imgs.length - 1) {
            idx = 0;
            imagenModal.src = imgs[idx].src;
            parrModal.textContent = imgs[idx].descripcion;
            return;
        };

        if (idx === null) {
            idx = index;
            imagenModal.src = imgs[idx + 1].src;
            parrModal.textContent = imgs[idx + 1].descripcion;
            idx += 1;
            return;
        }
        imagenModal.src = imgs[idx + 1].src;
        parrModal.textContent = imgs[idx + 1].descripcion;
        idx += 1;
        return;

    }

    function mostrarAnteriorImagen(e, imgs, index) {
        if (idx === 0) {
            idx = imgs.length - 1;
            imagenModal.src = imgs[idx].src;
            parrModal.textContent = imgs[idx].descripcion;
            return;
        };

        if (idx === null) {
            idx = index;
            imagenModal.src = imgs[idx - 1].src;
            parrModal.textContent = imgs[idx - 1].descripcion;
            idx -= 1;
            return;
        }

        imagenModal.src = imgs[idx - 1].src;
        parrModal.textContent = imgs[idx - 1].descripcion;
        idx -= 1;
        return;

    }

    function cerrarElModal() {
        modal[0].classList.remove('visible');
        idx = null;

        if (nextHandler) {
            botonNext.removeEventListener('click', nextHandler);
            nextHandler = null;
        }

        if (prevHandler) {
            botonPrev.removeEventListener('click', prevHandler);
            prevHandler = null;
        }

        if(downloadHandler){
            botonDownload.removeEventListener('click',downloadHandler);
            downloadHandler=null;
        }
    }

    function descargarImagen(e, imgs,index) {
        const a = document.createElement('a');
        a.href = imgs[index].src;
        a.download = 'image.jpg';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }

    function compartirFacebook(){
        const url='https://www.facebook.com/sharer/sharer.php?'+encodeURIComponent(window.location.href);
        window.open(url,'blank');
    }

    function compartirTwitter(){
        const url='https://www.twitter.com/intent/tweet?'+encodeURIComponent(window.location.href);
        window.open(url,'blank');
    }

    function mostrarItems(){
        galleryItems.forEach((item,index)=>{
            if(index<elementosVisibles){
                item.style.display='block';
            }else{
                item.style.display='none';
            }
        });

        if(elementosVisibles>=galleryItems.length){
            botonMasImgs.style.display='none';
        }
    }

})()