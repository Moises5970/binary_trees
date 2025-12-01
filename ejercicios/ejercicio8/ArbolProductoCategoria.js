const { Categoria, Producto } = require("../ejercicio8/Node");

class ArbolProductoCategoria {
  constructor() {
    this.raiz = null;
  }

  definirRaiz(nombre) {
    this.raiz = new Categoria(nombre);
  }

  //agregar productos
  agregarPrd(nombreCat, id, nombrePdr, precio) {
    const nodoCategoria = this.buscarCategoria(this.raiz, nombreCat);

    //si encuentra la categoria
    if (nodoCategoria) {
      //se crea el nuevo producto
      const nuevoPrd = new Producto(id, nombrePdr, precio);
      //agregrar producto
      nodoCategoria.productos.push(nuevoPrd);
      //avisar
      console.log(`se agrego ${nombrePdr}-$${precio} a ${nombreCat}`);
    } else {
      //avisar de que la categoria no existe
      console.log(`${nombreCat} no existe`);
    }
  }

  //buscar Categoria
  buscarCategoria(nodo, nombreBuscado) {
    //si esta vacio
    if (nodo === null) return null;
    //si lo encuentra, devolverlo
    if (nodo.nombre === nombreBuscado) return nodo;

    //buscar en subcategorias
    for (let sub of nodo.subcategorias) {
      const encontrado = this.buscarCategoria(sub, nombreBuscado);
      if (encontrado) return encontrado;
    }
    return null;
  }

  //agregar subcategoria
  agregarSubCat(nombrePadre, nombreNueCat) {
    //buscamos el nodo padre usando el nombre
    const nodoPadreEncontrado = this.buscarCategoria(this.raiz, nombrePadre);

    if (nodoPadreEncontrado) {
      nodoPadreEncontrado.subcategorias.push(new Categoria(nombreNueCat));
      //avisar
      console.log(`Subcategoria ${nombreNueCat} agrgada a ${nombrePadre}`);
    } else {
      console.log(`Categoria ${nombrePadre} no encontrada`);
    }
  }

  //listar
  listarCat(nombreCate = null) {
    let nodoInicio;

    //si se especifica categoria
    if (nombreCate) {
      nodoInicio = this.buscarCategoria(this.raiz, nombreCate);

      //si no lo encuentra
      if (!nodoInicio) {
        console.log(`No se necontro ${nombreCate}`);
        return;
      } else {
        console.log(`Listando desde ${nombreCate}`);
      }
    } else {
      //si no se especifica, empieza desde la raiz
      nodoInicio = this.raiz;
      console.log("Listando todo el inventario");
    }

    //metodo auxiliar (corregido con parentesis)
    this._listarRec(nodoInicio, 0);
  }

  _listarRec(nodo, nivel) {
    if (!nodo) return;

    const indentacion = " ".repeat(nivel * 4);

    //mostrar categoria
    console.log(`${indentacion} [${nodo.nombre}]`);

    //mostrar productos de la catergoria
    if (nodo.productos.length > 0) {
      nodo.productos.forEach((prod) => {
        //corregido: usar 'prod' en lugar de 'productos'
        console.log(`${indentacion} - ${prod.nombre}-$${prod.precio}`);
      });
    } else {
      console.log(`${indentacion} (Sin productos)`);
    }

    //baja a las subcategorias
    nodo.subcategorias.forEach((sub) => {
      this._listarRec(sub, nivel + 1);
    });
  }

  //mostrar arbol
  mostrar(nodo = this.raiz, nivel = 0) {
    if (!nodo) return;

    //calcular espaios
    const espacio = " ".repeat(nivel * 4);

    //imprimir categorias
    console.log(`${espacio} ${nodo.nombre}`);

    //imprimir productos
    if (nodo.productos && nodo.productos.length > 0) {
      nodo.productos.forEach((pord) => {
        console.log(
          `${espacio}  -[${pord.id}] ${pord.nombre} ($${pord.precio})`
        );
      });
    }

    if (nodo.subcategorias) {
      nodo.subcategorias.forEach((sub) => {
        this.mostrar(sub, nivel + 1);
      });
    }
  }
}

module.exports = ArbolProductoCategoria;
