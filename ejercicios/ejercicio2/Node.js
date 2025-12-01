//Clase para el nodo
class NodoExpresionBooleana {
  constructor(valor = null) {
    this.valor = valor; //recibir, true, false, And, Or, Not
    this.izquierdo = null;
    this.derecho = null;
  }
}

module.exports = NodoExpresionBooleana;
