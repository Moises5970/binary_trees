const NodoOperacion = require('../ejercicio6/Node');

class ArbolOperacion {
  constructor() {
    this.raiz = null;
  }

  //metodo para definir la raiz
  insertarRaiz(valor) {
    this.raiz = new NodoOperacion(valor);
    return this.raiz;
  }

  //insertar nodo izquierdo
  insertarHijoIzq(nodoPadre, valor) {
    nodoPadre.izquierdo = new NodoOperacion(valor);
    return nodoPadre.izquierdo;
  }

  //insertar nodo izquierdo
  insertarHijoDer(nodoPadre, valor) {
    nodoPadre.derecho = new NodoOperacion(valor);
    return nodoPadre.derecho;
  }

  evaluar(nodo = this.raiz) {
    //verificar si el nodo esta vacio
    if (!nodo) return null;

    //devolver el nodo que contenga true/false
    if (!['+', '-', '*', '/'].includes(nodo.valor)) {
      return nodo.valor;
    }

    //evaluar los hijos
    const izq = nodo.izquierdo ? this.evaluar(nodo.izquierdo) : null;
    const der = nodo.derecho ? this.evaluar(nodo.derecho) : null;

    switch (nodo.valor) {
      //cuando el opredaor es +
      case "+":
        return izq + der;
      //cuando el opredaor es -
      case "-":
        return izq - der;
      //cuando el opredaor es *
      case "*":
        return der * izq;
      //cuando el opredaor es /
      case "/":
        return izq / der;
      default:
        throw new Error(`Operador desconocido: ${nodo.valor}`);
    }
  }

  //Pre-orden: Raíz - Izquierda - Derecha
  preOrden(nodo = this.raiz, recorrido = []) {
    if (nodo != null) {
      recorrido.push(nodo.valor);
      this.preOrden(nodo.izquierdo, recorrido);
      this.preOrden(nodo.derecho, recorrido);
    }
    return recorrido;
  }

  //In-orden: Izquierda - Raíz - Derecha
  inOrden(nodo = this.raiz, recorrido = []) {
    if (nodo != null) {
      this.inOrden(nodo.izquierdo, recorrido);
      recorrido.push(nodo.valor);
      this.inOrden(nodo.derecho, recorrido);
    }
    return recorrido;
  }

  //Post-orden: Izquierda -  Derecha - Raíz
  postOrden(nodo = this.raiz, recorrido = []) {
    if (nodo != null) {
      this.postOrden(nodo.izquierdo, recorrido);
      this.postOrden(nodo.derecho, recorrido);
      recorrido.push(nodo.valor);
    }
    return recorrido;
  }

  mostrar(nodo = this.raiz, espacio = 0) {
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

module.exports = ArbolOperacion;