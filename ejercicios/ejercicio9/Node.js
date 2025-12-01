class NodoContacto {
  constructor(id, nombre, telefono, correo) {
    this.id = id;
    this.nombre = nombre;
    this.telefono = telefono;
    this.correo = correo;
    this.izquierdo = null;
    this.derecho = null;
  }
}

module.exports = NodoContacto;
