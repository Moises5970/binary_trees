class TareaProyecto {
  constructor(id, nombre, dependecia) {
    this.id = id;
    this.nombre = nombre;
    this.dependecia = dependecia;
    this.izquierdo = null;
    this.derecho = null;
    this.altura = 1;
  }
}

module.exports = TareaProyecto;
