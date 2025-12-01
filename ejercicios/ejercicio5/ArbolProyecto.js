const TareaProyecto = require("../ejercicio5/Node");

class ArbolDependencias {
  constructor() {
    this.raiz = null;
  }

  //definir la primera tarea
  definirTareaInicial(id, nombre) {
    this.raiz = new TareaProyecto(id, nombre);
  }

  //agregar tareas
  agregarTarea(idPadre, id, nombre) {
    const nodoPadre = this.buscarTarea(this.raiz, idPadre);

    //si encuentra al padre
    if (nodoPadre) {
      const nuevaTarea = new TareaProyecto(id, nombre);

      //agregar dependencia (del padre)
      nuevaTarea.dependencias.push(nodoPadre.id);

      //agregar a la lista de siguientes
      nodoPadre.siguientes.push(nuevaTarea);
    } else {
      //avisar si falla
      console.log("No se encontro tarea padre");
    }
  }

  //metodo buscar tarea
  buscarTarea(nodo, idBuscado) {
    //si esta vacio
    if (!nodo) return null;
    //si lo encuentra, retornar
    if (nodo.id === idBuscado) return nodo;

    //buscar en los hijos
    for (let hija of nodo.siguientes) {
      const encontrado = this.buscarTarea(hija, idBuscado);
      if (encontrado) return encontrado;
    }
    return null;
  }

  //orden de ejecucion (recorrido)
  ordenEjecucion(nodo = this.raiz, lista = []) {
    if (!nodo) return lista;

    //agregar tarea actual
    lista.push(`${nodo.nombre} (ID: ${nodo.id})`);

    //recorrer siguientes
    nodo.siguientes.forEach((hija) => {
      this.ordenEjecucion(hija, lista);
    });
    return lista;
  }

  //mostrar arbol
  mostrar(nodo = this.raiz, espacio = 0) {
    if (!nodo) return;

    //aumentar espacio
    espacio += 5;

    //info de dependencias
    let info = "";
    if (nodo.dependencias.length > 0) {
      info = ` [Dep: ${nodo.dependencias}]`;
    }

    //imprimir con indentacion original
    console.log(" ".repeat(espacio - 5) + nodo.id + nodo.nombre + info);

    //recursividad para hijos
    nodo.siguientes.forEach((hija) => {
      this.mostrar(hija, espacio);
    });
  }
}

module.exports = ArbolDependencias;
