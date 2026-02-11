export function mostrarSnackbar(mensaje,autoCerrar){
    const snackbar=document.querySelector('#snackbar');
    snackbar.textContent=mensaje;
    snackbar.className='show';

    if(autoCerrar){
        setTimeout(()=>{
            snackbar.classList.remove('show');
        },5000);
    }
}

export function noInternet(){
    mostrarSnackbar('Se ha perdido la conexión a internet',false);
}

export function internetRestaurado(){
    mostrarSnackbar('Se ha restablecido la conexión a internet',true);
}