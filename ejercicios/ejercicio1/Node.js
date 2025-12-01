//Clase para el nodo
class NodoDecision {
  constructor(criterio = null, resultado = null) {
    this.criterio = criterio; // pregunta
    this.resultado = resultado; // respuesta
    this.izquierdo = null; //no
    this.derecho = null; //si
  }
}

module.exports = NodoDecision;
