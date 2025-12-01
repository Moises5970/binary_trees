const NodoProducto = require("../ejercicio3/Node");

//clase para metodos del arbol
class ArbolInventario {
  constructor() {
    this.raiz = null;
  }

  //insertar productos
  insertar(id, nombre, precio) {
    if (this.raiz === null) {
      this.raiz = new NodoProducto(id, nombre, precio);
    } else {
      this._insertarNodo(this.raiz, id, nombre, precio);
    }
  }

  //insertar nodo
  _insertarNodo(nodo, id, nombre, precio) {
    if (id < nodo.id) {
      if (nodo.izquierdo === null) {
        nodo.izquierdo = new NodoProducto(id, nombre, precio);
      } else {
        this._insertarNodo(nodo.izquierdo, id, nombre, precio);
      }
    } else if (id > nodo.id) {
      if (nodo.derecho === null) {
        nodo.derecho = new NodoProducto(id, nombre, precio);
      } else {
        this._insertarNodo(nodo.derecho, id, nombre, precio);
      }
    }
  }

  //buscar por id
  buscar(id, nodo = this.raiz) {
    if (nodo === null) return null; // Árbol vacío o fin del camino
    if (id === nodo.id)
      return { id: nodo.id, nombre: nodo.nombre, precio: nodo.precio }; //lo encontro y los datos
    if (id < nodo.id) return this.buscar(id, nodo.izquierdo); //buscar por el otro lado
    return this.buscar(id, nodo.derecho);
  }

  // Preorden: Raíz – Izquierda – Derecha
  preOrden(nodo = this.raiz, recorrido = []) {
    if (nodo !== null) {
      recorrido.push({ id: nodo.id, nombre: nodo.nombre, precio: nodo.precio });
      this.preOrden(nodo.izquierdo, recorrido);
      this.preOrden(nodo.derecho, recorrido);
    }
    return recorrido;
  }

  // Inorden: Izquierda – Raíz – Derecha
  inOrden(nodo = this.raiz, recorrido = []) {
    if (nodo !== null) {
      this.inOrden(nodo.izquierdo, recorrido);
      recorrido.push({ id: nodo.id, nombre: nodo.nombre, precio: nodo.precio });
      this.inOrden(nodo.derecho, recorrido);
    }
    return recorrido;
  }

  // Postorden: Izquierda – Derecha – Raíz
  postOrden(nodo = this.raiz, recorrido = []) {
    if (nodo !== null) {
      this.postOrden(nodo.izquierdo, recorrido);
      this.postOrden(nodo.derecho, recorrido);
      recorrido.push({ id: nodo.id, nombre: nodo.nombre, precio: nodo.precio });
    }
    return recorrido;
  }

  // Mostrar el árbol visualmente
  mostrar(nodo = this.raiz, espacio = 0) {
    if (nodo === null) return;
    espacio += 5;
    this.mostrar(nodo.derecho, espacio);
    console.log(" ".repeat(espacio - 5) + `${nodo.id} - ${nodo.nombre}`);
    this.mostrar(nodo.izquierdo, espacio);
  }

  //eliminar
  eliminar(id) {
    this.raiz = this._eliminarNodo(this.raiz, id);
  }

  _eliminarNodo(nodo, id) {
    if (nodo === null) return null;

    if (id < nodo.id) {
      nodo.izquierdo = this._eliminarNodo(nodo.izquierdo, id);
      return nodo;
    } else if (id > nodo.id) {
      nodo.derecho = this._eliminarNodo(nodo.derecho, id);
      return nodo;
    }else{
      //cuando el nodo no tiene o 1 hijo
      if(nodo.izquierdo === null) return nodo.derecho;
      if(nodo.derecho === null) return nodo.izquierdo;
      
      //caso de dos hijo
      let sucesor = this._encontrarMinimo=Minimo(nodo.derecho);

      //copiamos datos
      nodo.id = sucesor.id;
      nodo.nombre = sucesor.nombre;
      nodo.precio = sucesor.precio;

      nodo.derecho = this._eliminarNodo(nodo.derecho, sucesor.id);
      return nodo;
    }
  }

  _encontrarMinimo(nodo){
    while (nodo.izquierdo !== null){
      nodo = nodo.izquierdo;
    }
    return nodo;
  }
}
module.exports = ArbolInventario;
