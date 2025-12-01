const NodoArchivo = require("./Node");

class ArbolDirectorio {
  constructor() {
    this.raiz = null;
  }

  //insertar productos
  insertar(nombre, tamanio) {
    if (this.raiz === null) {
      this.raiz = new NodoArchivo(nombre, tamanio);
    } else {
      this._insertarNodo(this.raiz, nombre, tamanio);
    }
  }

  //insertar nodo
  _insertarNodo(nodo, nombre, tamanio) {
    if (id < nodo.id) {
      if (nodo.izquierdo === null) {
        nodo.izquierdo = new NodoArchivo(nombre, tamanio);
      } else {
        this._insertarNodo(nodo.izquierdo, nombre, tamanio);
      }
    } else if (id > nodo.id) {
      if (nodo.derecho === null) {
        nodo.derecho = new NodoArchivo(nombre, tamanio);
      } else {
        this._insertarNodo(nodo.derecho, nombre, tamanio);
      }
    }
  }

  
}
