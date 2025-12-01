class NodoArchivo{
    constructor(nombre, tamanio = 0, directorio = false){
        this.nombre = nombre;
        this.tamanio = tamanio;
        this.izquierdo = nuul;
        this.derecho = null;
    }
}

module.exports = NodoArchivo;