const NodoExpresionBooleana = require("../ejercicio2/Node");

//clase para el arbol
class ArbolExpresionBooleana {
  constructor() {
    this.raiz = null;
  }

  //metodo para definir la raiz
  insertarRaiz(valor, izquierdo = null, derecho = null) {
    this.raiz = new NodoExpresionBooleana(valor);
    return this.raiz;
  }

  //insertar nodo izquierdo
  insertarHijoIzq(nodoPadre, valor) {
    nodoPadre.izquierdo = new NodoExpresionBooleana(valor);
    return nodoPadre.izquierdo;
  }

  //insertar nodo izquierdo
  insertarHijoDer(nodoPadre, valor) {
    nodoPadre.derecho = new NodoExpresionBooleana(valor);
    return nodoPadre.derecho;
  }

  evaluar(nodo = this.raiz) {
    //verificar si el nodo esta vacio
    if (!nodo) return null;

    //devolver el nodo que contenga true/false
    if (nodo.valor === true || nodo.valor === false){
      return nodo.valor
    }

    //evaluar los hijos
    const izq = nodo.izquierdo ? this.evaluar(nodo.izquierdo) : null;
    const der = nodo.derecho ? this.evaluar(nodo.derecho) : null;

    switch (nodo.valor) {
      //cuando el opredaor es AND
      case "AND":
        return izq && der;
        //cuando el opredaor es OR
      case "OR":
        return izq || der;
        //cuando el opredaor es NOT
      case "NOT":
        return !izq;
      default:
        throw new Error(`Operador desconocido: ${nodo.valor}`);
    }
  }

  //Pre-orden: Raíz - Izquierda - Derecha
  preOrden(nodo = this.raiz, recorrido = []){
    if (nodo != null){
      recorrido.push(nodo.valor);
      this.preOrden(nodo.izquierdo, recorrido)
      this.preOrden(nodo.derecho, recorrido)
    }
    return recorrido;
  }

  //In-orden: Izquierda - Raíz - Derecha
  inOrden(nodo = this.raiz, recorrido = []){
    if (nodo != null){
      this.inOrden(nodo.izquierdo, recorrido)
      recorrido.push(nodo.valor);
      this.inOrden(nodo.derecho, recorrido)
    }
    return recorrido;
  }

  //Post-orden: Izquierda -  Derecha - Raíz
  postOrden(nodo = this.raiz, recorrido = []){
    if (nodo != null){
      this.postOrden(nodo.izquierdo, recorrido)
      this.postOrden(nodo.derecho, recorrido)
      recorrido.push(nodo.valor);
    }
    return recorrido;
  }

  mostrar(nodo = this.raiz, espacio = 0){
    if (nodo == null) return;
    espacio += 5;
    //mostrar derecha
    this.mostrar(nodo.derecho, espacio);
    //mostrar nodo actual
    console.log(" ".repeat(espacio - 5) + nodo.valor);
    //mostrar izquierda
    this.mostrar(nodo.izquierdo, espacio);
  }
}

module.exports = ArbolExpresionBooleana;
