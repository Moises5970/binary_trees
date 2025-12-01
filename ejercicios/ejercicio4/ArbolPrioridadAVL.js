const nodoTarea = require("../ejercicio4/Node");

class ArbolPrioridadAVL {
  constructor() {
    this.raiz = null;
  }

  // sacar altura sin que truene
  altura(nodo) {
    return nodo ? nodo.altura : 0;
  }

  // obtener el factor para saber si gira o no
  balance(nodo) {
    return nodo ? this.altura(nodo.izquierdo) - this.altura(nodo.derecho) : 0;
  }

  // giro derecha
  rotacionDerecha(y) {
    const x = y.izquierdo;
    const T2 = x.derecho;

    x.derecho = y;
    y.izquierdo = T2;

    y.altura = Math.max(this.altura(y.izquierdo), this.altura(y.derecho)) + 1;
    x.altura = Math.max(this.altura(x.izquierdo), this.altura(x.derecho)) + 1;

    return x;
  }

  // giro izquierda
  rotacionIzquierda(x) {
    const y = x.derecho;
    const T2 = y.izquierdo;

    y.izquierdo = x;
    x.derecho = T2;

    x.altura = Math.max(this.altura(x.izquierdo), this.altura(x.derecho)) + 1;
    y.altura = Math.max(this.altura(y.izquierdo), this.altura(y.derecho)) + 1;

    return y;
  }

  // insertar tarea según prioridad
  insertar(id, descripcion, prioridad) {
    this.raiz = this._insertarNodo(this.raiz, id, descripcion, prioridad);
  }

  _insertarNodo(nodo, id, descripcion, prioridad) {
    // caso base, no hay nada
    if (!nodo) return new nodoTarea(id, descripcion, prioridad);

    // ordenar por prioridad
    if (prioridad > nodo.prioridad) {
      nodo.izquierdo = this._insertarNodo(
        nodo.izquierdo,
        id,
        descripcion,
        prioridad
      );
    } else {
      nodo.derecho = this._insertarNodo(
        nodo.derecho,
        id,
        descripcion,
        prioridad
      );
    }

    // actualizar altura
    nodo.altura =
      1 + Math.max(this.altura(nodo.izquierdo), this.altura(nodo.derecho));

    // revisar si está cargado a un lado
    const factor = this.balance(nodo);

    // izq-izq
    if (factor > 1 && prioridad > nodo.izquierdo.prioridad) {
      return this.rotacionDerecha(nodo);
    }

    // der-der
    if (factor < -1 && prioridad <= nodo.derecho.prioridad) {
      return this.rotacionIzquierda(nodo);
    }

    // izq-der
    if (factor > 1 && prioridad <= nodo.izquierdo.prioridad) {
      nodo.izquierdo = this.rotacionIzquierda(nodo.izquierdo);
      return this.rotacionDerecha(nodo);
    }

    // der-izq
    if (factor < -1 && prioridad > nodo.derecho.prioridad) {
      nodo.derecho = this.rotacionDerecha(nodo.derecho);
      return this.rotacionIzquierda(nodo);
    }

    // no hubo giros
    return nodo;
  }

  // buscar el nodo con la prioridad más alta
  _maximo(nodo) {
    while (nodo.izquierdo) nodo = nodo.izquierdo;
    return nodo;
  }

  // sacar la tarea de mayor prioridad
  extraerMax() {
    if (!this.raiz) return null;

    const max = this._maximo(this.raiz);
    this.raiz = this._eliminar(this.raiz, max.prioridad);
    return max;
  }

  // eliminar una tarea por prioridad
eliminarPorPrioridad(prioridad) {
  this.raiz = this._eliminar(this.raiz, prioridad);
}

  // eliminar nodo por prioridad
  _eliminar(nodo, prioridad) {
    if (!nodo) return null;

    if (prioridad > nodo.prioridad) {
      nodo.izquierdo = this._eliminar(nodo.izquierdo, prioridad);
    } else if (prioridad < nodo.prioridad) {
      nodo.derecho = this._eliminar(nodo.derecho, prioridad);
    } else {
      if (!nodo.izquierdo || !nodo.derecho) {
        nodo = nodo.izquierdo || nodo.derecho;
      } else {
        const maxIzq = this._maximo(nodo.izquierdo);
        nodo.prioridad = maxIzq.prioridad;
        nodo.id = maxIzq.id;
        nodo.descripcion = maxIzq.descripcion;

        nodo.izquierdo = this._eliminar(nodo.izquierdo, maxIzq.prioridad);
      }
    }

    if (!nodo) return null;

    nodo.altura =
      1 + Math.max(this.altura(nodo.izquierdo), this.altura(nodo.derecho));

    const factor = this.balance(nodo);

    if (factor > 1 && this.balance(nodo.izquierdo) >= 0) {
      return this.rotacionDerecha(nodo);
    }

    if (factor > 1 && this.balance(nodo.izquierdo) < 0) {
      nodo.izquierdo = this.rotacionIzquierda(nodo.izquierdo);
      return this.rotacionDerecha(nodo);
    }

    if (factor < -1 && this.balance(nodo.derecho) <= 0) {
      return this.rotacionIzquierda(nodo);
    }

    if (factor < -1 && this.balance(nodo.derecho) > 0) {
      nodo.derecho = this.rotacionDerecha(nodo.derecho);
      return this.rotacionIzquierda(nodo);
    }

    return nodo;
  }

  // recorrer de mayor a menor prioridad
  listarPrioridadDesc() {
    const lista = [];
    this._recorrerDesc(this.raiz, lista);
    return lista;
  }

  _recorrerDesc(nodo, lista) {
    if (!nodo) return;

    // primero derecha (prioridades bajas)
    this._recorrerDesc(nodo.izquierdo, lista);

    lista.push({
      id: nodo.id,
      descripcion: nodo.descripcion,
      prioridad: nodo.prioridad,
    });

    // luego izquierda
    this._recorrerDesc(nodo.derecho, lista);
  }

  // imprimir árbol
  mostrar(nodo = this.raiz, espacio = 0) {
    if (nodo === null) return;
    espacio += 5;
    this.mostrar(nodo.derecho, espacio);
    console.log(" ".repeat(espacio - 5) + `${nodo.id} - ${nodo.descripcion} (Prioridad: ${nodo.prioridad})`);
    this.mostrar(nodo.izquierdo, espacio);
  }
}

module.exports = ArbolPrioridadAVL;
