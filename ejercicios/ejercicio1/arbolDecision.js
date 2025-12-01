const NodoDecision = require("../ejercicio1/Node");

//clase árbol de decision
class ArbolDecision {
  constructor() {
    this.raiz = null;
  }

  //crear la raiz - pregunta
  insertarRaiz(criterio) {
    this.raiz = new NodoDecision(criterio);
    return this.raiz;
  }

  //insertar hijo izquierdo para respuesta no
  insertarHijoIzq(nodoPadre, criterio = null, resultado = null) {
    nodoPadre.izquierdo = new NodoDecision(criterio, resultado);
    return nodoPadre.izquierdo;
  }

  //insertar hijo derecho para respuesta si
  insertarHijoDer(nodoPadre, criterio = null, resultado = null) {
    nodoPadre.derecho = new NodoDecision(criterio, resultado);
    return nodoPadre.derecho;
  }

  //método para contruir el árbol y clasificar las frutas
  clasificar(respuestas, nodo = this.raiz) {
    //verficar el resultado
    if (nodo.resultado) {
      return nodo.resultado;
    }

    //obtener resultado
    const respuesta = respuestas[nodo.criterio];

    //Si no se responde a la pregunta, se la avisa
    if (respuesta == undefined) {
      throw new Error(`Falta responder: ${nodo.criterio}`);
    }

    //decidir a que lado ir
    if (respuesta === true) {
      return this.clasificar(respuestas, nodo.derecho);
    } else {
      return this.clasificar(respuestas, nodo.izquierdo);
    }
  }

  //Pre-orden: Raíz - Izquierda - Derecha
  preOrden(nodo = this.raiz, recorrido = []) {
    if (nodo != null) {
      recorrido.push(nodo.criterio != null ? nodo.criterio : nodo.resultado);
      this.preOrden(nodo.izquierdo, recorrido);
      this.preOrden(nodo.derecho, recorrido);
    }
    return recorrido;
  }

  //In-orden: Izquierda - Raíz - Derecha
  inOrden(nodo = this.raiz, recorrido = []) {
    if (nodo != null) {
      this.inOrden(nodo.izquierdo, recorrido);
      recorrido.push(nodo.criterio != null ? nodo.criterio : nodo.resultado);
      this.inOrden(nodo.derecho, recorrido);
    }
    return recorrido;
  }

  //Post-orden: Izquierda -  Derecha - Raíz
  postOrden(nodo = this.raiz, recorrido = []) {
    if (nodo != null) {
      this.postOrden(nodo.izquierdo, recorrido);
      this.postOrden(nodo.derecho, recorrido);
      recorrido.push(nodo.criterio != null ? nodo.criterio : nodo.resultado);
    }
    return recorrido;
  }

  mostrar(nodo = this.raiz, espacio = 0){
    if(nodo == null) return;
    espacio +=5;
    //mostrar derecha
    this.mostrar(nodo.derecho, espacio);
    //mostrar nodo actual
    const valor = nodo.criterio !== null ? nodo.criterio : `[${nodo.resultado}]`;
    console.log(" ".repeat(espacio - 5) + valor);
    //mostrar izquierda
    this.mostrar(nodo.izquierdo, espacio);
  }
}

module.exports = ArbolDecision;
