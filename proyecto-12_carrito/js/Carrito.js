export class Carrito {
    constructor(productos = []) {
        this.moneda = ' €';
        this.productos = productos;
    }
    addNewProd(producto) {
        this.productos.push(producto);
    }
    agregarCantidad(id) {
        this.productos = this.productos.map(elem => {
            if (elem.id === id) {
                elem.cantidad += 1;
                return elem;
            }
            return elem;
        })
    }
    restarCantidad(id) {
        this.productos = this.productos.map(elem => {
            if (elem.id === id) {
                elem.cantidad -= 1;
                return elem;
            }
            return elem;
        })
    }
    getCarrito() {
        const initialValue = 0;
        const valorAcum = this.productos.reduce(
            (accumulator, currentElem) => accumulator + (currentElem.cantidad * currentElem.precio),
            initialValue,
        );
        const init=0;
        const valorAcumCant = this.productos.reduce(
            (accumulator, currentElem) => accumulator + (currentElem.cantidad),
            init,
        );
        return { productos: this.productos, moneda: this.moneda,total:valorAcum,cantTotal:valorAcumCant }
    }
}