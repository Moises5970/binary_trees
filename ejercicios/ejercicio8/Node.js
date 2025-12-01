//para este ejercicio se usa un arbol general
//puede haber mas de una categoria y mas de un producto en ella

//seran dos nodos, pues producto y categoria no son lo mismo

//Producto - recibe id, nombre y precio
class Producto {
  constructor(id, nombre, precio) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
  }
}

//Categoria - guarda sus productos y subcategorias
class Categoria {
  constructor(nombre) {
    this.nombre = nombre;
    this.productos = []; //arreglo vacio para productos
    this.subcategorias = []; //arreglo vacio para subcategorias
  }
}
module.exports = { Categoria, Producto };
