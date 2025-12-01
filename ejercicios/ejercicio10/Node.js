class NodoProducto {
    constructor(id, nombre, precio, cantidad){
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
        this.izquierdo = null;
        this.derecho = null;
        this.altura = 1;
    }
}

module.exports = NodoProducto;