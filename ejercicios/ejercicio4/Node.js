//calse para el nodo
class NodoTarea {
  constructor(id, descripcion, prioridad) {
    this.id = id;
    this.descripcion = descripcion;
    this.prioridad = prioridad;
    this.izquierdo = null;
    this.derecho = null;
    this.altura = 1; //la altura inicial
  }
}

module.exports = NodoTarea;