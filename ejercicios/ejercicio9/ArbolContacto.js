const NodoContacto = require("../ejercicio9/Node");

class ArbolContacto {
  constructor() {
    this.raiz = null;
  }

  //insertar productos
  insertar(id, nombre, telefono, correo) {
    if (this.raiz === null) {
      this.raiz = new NodoContacto(id, nombre, telefono, correo);
    } else {
      this._insertarNodo(this.raiz, id, nombre, telefono, correo);
    }
  }

  _insertarNodo(nodo, id, nombre, telefono, correo) {
    if (id < nodo.id) {
      if (nodo.izquierdo === null) {
        nodo.izquierdo = new NodoContacto(id, nombre, telefono, correo);
      } else {
        this._insertarNodo(nodo.izquierdo, id, nombre, telefono, correo);
      }
    } else if (id > nodo.id) {
      if (nodo.derecho === null) {
        nodo.derecho = new NodoContacto(id, nombre, telefono, correo);
      } else {
        this._insertarNodo(nodo.derecho, id, nombre, telefono, correo);
      }
    }
  }

  //buscar por id
  buscar(id, nodo = this.raiz) {
    if (nodo === null) return null; // Árbol vacío o fin del camino
    if (id === nodo.id)
      return {
        id: nodo.id,
        nombre: nodo.nombre,
        telefono: nodo.telefono,
        correo: nodo.correo,
      }; //lo encontro y los datos
    if (id < nodo.id) return this.buscar(id, nodo.izquierdo); //buscar por el otro lado
    return this.buscar(id, nodo.derecho);
  }

  //buscar por nombre
  buscarNombre(nombre, nodo = this.raiz) {
    if (nodo === null) return null;

    //si encontramos el nombre, deamso el nodo
    if (nodo.nombre === nombre)
      return {
        nombre: nodo.nombre,
        telefono: nodo.telefono,
        correo: nodo.correo,
      };

    //buscar en izquerda
    const encontadoIzquierdo = this.buscarNombre(nombre, nodo.izquierdo);
    if (encontadoIzquierdo !== null) return encontadoIzquierdo;

    //si no es izquierda se busca en derecha
    return this.buscarNombre(nombre, nodo.derecho);
  }

  listaAlfa() {
    //obtener todos los nodos
    const listaContacto = this._obtenerTodos(this.raiz, []);

    //ordenar la lista
    listaContacto.sort((a, b) => {
      if (a.nombre < b.nombre) return -1;
      if (a.nombre > b.nombre) return 1;
      return 0;
    });

    //mostrar lista
    listaContacto.forEach((c) => {
      console.log(`[id: ${c.id} ${c.nombre} | Tel: ${c.telefono}]`);
    });
  }

  //obtener todos los nodos
  _obtenerTodos(nodo, lista) {
    if (nodo !== null) {
      this._obtenerTodos(nodo.izquierdo, lista);
      lista.push(nodo);
      this._obtenerTodos(nodo.derecho, lista);
    }
    return lista;
  }

  // Preorden: Raíz – Izquierda – Derecha
  preOrden(nodo = this.raiz, recorrido = []) {
    if (nodo !== null) {
      recorrido.push({
        id: nodo.id,
        nombre: nodo.nombre,
        telefono: nodo.telefono,
        correo: nodo.correo,
      });
      this.preOrden(nodo.izquierdo, recorrido);
      this.preOrden(nodo.derecho, recorrido);
    }
    return recorrido;
  }

  // Inorden: Izquierda – Raíz – Derecha
  inOrden(nodo = this.raiz, recorrido = []) {
    if (nodo !== null) {
      this.inOrden(nodo.izquierdo, recorrido);
      recorrido.push({
        id: nodo.id,
        nombre: nodo.nombre,
        telefono: nodo.telefono,
        correo: nodo.correo,
      });
      this.inOrden(nodo.derecho, recorrido);
    }
    return recorrido;
  }

  // Postorden: Izquierda – Derecha – Raíz
  postOrden(nodo = this.raiz, recorrido = []) {
    if (nodo !== null) {
      this.postOrden(nodo.izquierdo, recorrido);
      this.postOrden(nodo.derecho, recorrido);
      recorrido.push({
        id: nodo.id,
        nombre: nodo.nombre,
        telefono: nodo.telefono,
        correo: nodo.correo,
      });
    }
    return recorrido;
  }

  // Mostrar el árbol visualmente
  mostrar(nodo = this.raiz, espacio = 0) {
    if (nodo === null) return;
    espacio += 5;
    this.mostrar(nodo.derecho, espacio);
    console.log(" ".repeat(espacio - 5) + `${nodo.id}-${nodo.nombre}`);
    this.mostrar(nodo.izquierdo, espacio);
  }
}

module.exports = ArbolContacto;
