const NodoProducto = require("./Node.js");

class ArbolInventarioAVL {
  constructor() {
    this.raiz = null;
  }

  altura(nodo) {
    if (nodo === null) return 0;
    return nodo.altura;
  }

  // Calcular el factor de equilibrio
  factorBalance(nodo) {
    if (nodo === null) return 0;
    return this.altura(nodo.izquierdo) - this.altura(nodo.derecho);
  }

  // Rotación simple a la derecha
  rotarDerecha(y) {
    const x = y.izquierdo;
    const T2 = x.derecho;

    // Realizar rotación
    x.derecho = y;
    y.izquierdo = T2;

    // Actualizar alturas
    y.altura = 1 + Math.max(this.altura(y.izquierdo), this.altura(y.derecho));
    x.altura = 1 + Math.max(this.altura(x.izquierdo), this.altura(x.derecho));

    // Nueva raíz del subárbol
    return x;
  }

  // Rotación simple a la izquierda
  rotarIzquierda(x) {
    const y = x.derecho;
    const T2 = y.izquierdo;

    // Rotar
    y.izquierdo = x;
    x.derecho = T2;

    // Actualizar alturas
    x.altura = 1 + Math.max(this.altura(x.izquierdo), this.altura(x.derecho));
    y.altura = 1 + Math.max(this.altura(y.izquierdo), this.altura(y.derecho));

    return y;
  }

  // Insertar un valor en el árbol AVL
  insertar(id, nombre, precio, cantidad) {
    this.raiz = this._insertarRec(this.raiz, id, nombre, precio, cantidad);
  }

  _insertarRec(nodo, id, nombre, precio, cantidad) {
    // Inserción normal de ABB
    if (nodo === null) return new NodoProducto(id, nombre, precio, cantidad);

    if (cantidad < nodo.cantidad)
      nodo.izquierdo = this._insertarRec(
        nodo.izquierdo,
        id,
        nombre,
        precio,
        cantidad
      );
    else if (cantidad > nodo.cantidad)
      nodo.derecho = this._insertarRec(
        nodo.derecho,
        id,
        nombre,
        precio,
        cantidad
      );
    else {
      return nodo; // No se permiten duplicados
    }

    // Actualizar altura
    nodo.altura =
      1 + Math.max(this.altura(nodo.izquierdo), this.altura(nodo.derecho));

    // Obtener el factor de balance
    const balance = this.factorBalance(nodo);

    // Casos de rotaciones
    if (balance > 1 && cantidad < nodo.izquierdo.cantidad)
      return this.rotarDerecha(nodo); // Izquierda-Izquierda
    if (balance < -1 && cantidad > nodo.derecho.cantidad)
      return this.rotarIzquierda(nodo); // Derecha-Derecha
    if (balance > 1 && cantidad > nodo.izquierdo.cantidad) {
      // Izquierda-Derecha
      nodo.izquierdo = this.rotarIzquierda(nodo.izquierdo);
      return this.rotarDerecha(nodo);
    }
    if (balance < -1 && cantidad < nodo.derecho.cantidad) {
      // Derecha-Izquierda
      nodo.derecho = this.rotarDerecha(nodo.derecho);
      return this.rotarIzquierda(nodo);
    }

    return nodo; // Nodo balanceado
  }

  // buscar por id (recorrido completo)
  buscarId(nodo, id) {
    if (!nodo) return null;
    if (nodo.id === id) return nodo;  // <-- corregido (antes estaba mal)

    let izq = this.buscarId(nodo.izquierdo, id); // buscar en izquierda
    if (izq) return izq;

    // si no, buscar en la derecha
    return this.buscarId(nodo.derecho, id);
  }

  // eliminar por id (no por stock)
  eliminar(id) {
    //si el árbol esta vacio
    if (!this.raiz) return;

    // reemplaza la raiz por la nueva versión del árbol tras eliminar
    this.raiz = this._eliminarPorId(this.raiz, id);
  }

  // eliminar buscando por ID, no por stock
  _eliminarPorId(nodo, id) {
    if (!nodo) return null;

    // recorrer ambos lados porque NO está ordenado por id
    nodo.izquierdo = this._eliminarPorId(nodo.izquierdo, id);
    nodo.derecho = this._eliminarPorId(nodo.derecho, id);

    // si no es el que queremos, lo dejamos igual
    if (nodo.id !== id) return nodo;

    // --- Aquí ya lo encontramos ---

    // sin hijos
    if (!nodo.izquierdo && !nodo.derecho) return null;

    // un hijo
    if (!nodo.izquierdo) return nodo.derecho;
    if (!nodo.derecho) return nodo.izquierdo;

    // dos hijos → reemplazo con sucesor (menor del subárbol derecho)
    let sucesor = this._min(nodo.derecho);

    nodo.id = sucesor.id;
    nodo.nombre = sucesor.nombre;
    nodo.precio = sucesor.precio;
    nodo.cantidad = sucesor.cantidad;

    nodo.derecho = this._eliminarPorId(nodo.derecho, sucesor.id);

    return nodo;
  }

  // AUXILIAR: eliminar SEGÚN STOCK (AVL)
  _eliminarRec(nodo, cantidad) {
    if (!nodo) return null;

    if (cantidad < nodo.cantidad) {
      nodo.izquierdo = this._eliminarRec(nodo.izquierdo, cantidad);
    } else if (cantidad > nodo.cantidad) {
      nodo.derecho = this._eliminarRec(nodo.derecho, cantidad);
    } else {
      // Nodo encontrado
      if (!nodo.izquierdo || !nodo.derecho) {
        nodo = nodo.izquierdo || nodo.derecho;
      } else {
        // Sucesor: el menor del subárbol derecho
        const temp = this._min(nodo.derecho);

        nodo.id = temp.id;
        nodo.nombre = temp.nombre;
        nodo.precio = temp.precio;
        nodo.cantidad = temp.cantidad;

        nodo.derecho = this._eliminarRec(nodo.derecho, temp.cantidad);
      }
    }

    if (!nodo) return null;

    // Actualizar altura
    nodo.altura =
      1 + Math.max(this.altura(nodo.izquierdo), this.altura(nodo.derecho));

    // Rebalanceo
    const balance = this.factorBalance(nodo);

    if (balance > 1 && this.factorBalance(nodo.izquierdo) >= 0)
      return this.rotarDerecha(nodo);

    if (balance > 1 && this.factorBalance(nodo.izquierdo) < 0) {
      nodo.izquierdo = this.rotarIzquierda(nodo.izquierdo);
      return this.rotarDerecha(nodo);
    }

    if (balance < -1 && this.factorBalance(nodo.derecho) <= 0)
      return this.rotarIzquierda(nodo);

    if (balance < -1 && this.factorBalance(nodo.derecho) > 0) {
      nodo.derecho = this.rotarDerecha(nodo.derecho);
      return this.rotarIzquierda(nodo);
    }

    return nodo;
  }

  //auxiliar
  _min(nodo) {
    while (nodo.izquierdo) nodo = nodo.izquierdo;
    return nodo;
  }

  //obtener el porducto con mayor stock - el que esta a la derecha
  obtenerMax() {
    if (!this.raiz) return null;
    //raiz
    let actual = this.raiz;
    //mientras el nodo derecho no este vacio
    while (actual.derecho) actual = actual.derecho;
    return { id: actual.id, nombre: actual.nombre, cantidad: actual.cantidad };
  }

  //los mismo que el maximo, solo que a la izquierda
  //obtener el porducto con menor stock - el que esta a la izquierda
  obtenerMin() {
    if (!this.raiz) return null;
    //raiz
    let actual = this.raiz;
    //mientras el nodo derecho no este vacio
    while (actual.izquierdo) actual = actual.izquierdo;
    return { id: actual.id, nombre: actual.nombre, cantidad: actual.cantidad };
  }

  // Mostrar árbol visualmente
  mostrar(nodo = this.raiz, espacio = 0) {
    if (nodo === null) return;
    espacio += 5;
    this.mostrar(nodo.derecho, espacio);
    console.log(
      " ".repeat(espacio - 5) +
        `[Cant: ${nodo.cantidad}] ${nodo.nombre} ${nodo.id}`
    );
    this.mostrar(nodo.izquierdo, espacio);
  }

  // Recorrido Inorden (para ver orden)
  inorden(nodo = this.raiz) {
    if (nodo !== null) {
      this.inorden(nodo.izquierdo);
      console.log(`${nodo.nombre} (Stock: ${nodo.cantidad})`);
      this.inorden(nodo.derecho);
    }
  }
}

module.exports = ArbolInventarioAVL;
