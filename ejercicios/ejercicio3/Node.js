//clase para nodo
class NodeProducto {
  constructor(id, nombre, precio) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
    this.izquierdo = null;
    this.derecho = null;
  }
}

module.exports = NodeProducto;
