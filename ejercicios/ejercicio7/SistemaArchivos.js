const { Archivo, Directorio } = require("./Node");

class SistemaArchivos {
  constructor() {
    this.raiz = null;
  }

  //carpeta raiz
  definirRaiz(nombre) {
    this.raiz = new Directorio(nombre);
  }

  //buscar directorio
  buscarDir(nodo, nombreBuscado) {
    if (!nodo) return null;
    if (nodo.nombre === nombreBuscado) return nodo;

    //buscar el las subcarpetas
    for (let sub of nodo.subdirectorios) {
      const encontrado = this.buscarDir(sub, nombreBuscado);
      if (encontrado) return encontrado;
    }
    return null;
  }

  //agregar directorio
  agregarDir(nodoPadre, nombreNuevoDir) {
    const padre = this.buscarDir(this.raiz, nodoPadre);

    if (padre) {
      padre.subdirectorios.push(new Directorio(nombreNuevoDir));

      //avisar
      console.log(`${nombreNuevoDir} creada en '${nodoPadre}'`);
    } else {
      throw console.error(`${nodoPadre} no encontrado`);
    }
  }

  agregarArch(nodoPadre, nombreArch, tamano) {
    const dir = this.buscarDir(this.raiz, nodoPadre);

    if (dir) {
      const nuevoArch = new Archivo(nombreArch, tamano);
      dir.archivos.push(nuevoArch);
      console.log(`${nombreArch} creada en '${nodoPadre}'`);
    } else {
      throw console.error(`${nodoPadre} no encontrado`);
    }
  }

  //calcular tamaño
  obtenerTamano(nombreDir) {
    const dir = this.buscarDir(this.raiz, nombreDir);
    if (!dir) return 0;
    return this._calcularPesoRec(dir);
  }

  //calculo auxiliar
  _calcularPesoRec(nodo) {
    let total = 0;

    //sumar el peso
    nodo.archivos.forEach((arch) => {
      total += arch.tamano;
    });

    //sumar los subdirectorios
    nodo.subdirectorios.forEach((sub) => {
      total += this._calcularPesoRec(sub);
    });

    return total;
  }

  listarDir(nombreDir) {
    const dir = this.buscarDir(this.raiz, nombreDir);

    if (dir) {
      console.log(`Directorio: ${nombreDir}`);
      //archivos
      dir.archivos.forEach((arch) =>
        console.log(`[FILE] ${arch.nombre} - ${arch.tamano}MB`)
      );
      //subcarpetas
      dir.subdirectorios.forEach((sub) => console.log(`[DIR] ${sub.nombre}`));
    } else {
      throw new Error("Directrio no encontrado");
    }
  }

  //mostrar arbol completo
  mostrar(nodo = this.raiz, espacio = 0) {
    if (!nodo) return;

    espacio += 5;

    //imprimir directorio
    console.log(" ".repeat(espacio - 5) + " " + nodo.nombre);

    //imprimir archivos del directorio
    nodo.archivos.forEach((arch) => {
      console.log(
        " ".repeat(espacio) + " " + arch.nombre + " (" + arch.tamano + "MB)"
      );
    });

    //subdirectorios
    nodo.subdirectorios.forEach((sub) => {
      this.mostrar(sub, espacio);
    });
  }
}

module.exports = SistemaArchivos;
