const ArbolProductoCategoria = require("../ejercicio8/ArbolProductoCategoria");

try {
  //instaciar arbol
  const arbol = new ArbolProductoCategoria();

  //definir raiz
  arbol.definirRaiz("Supermercado");

  //categorias
  arbol.agregarSubCat("Supermercado", "Electronica");
  arbol.agregarSubCat("Supermercado", "Ropa");
  arbol.agregarSubCat("Supermercado", "Hogar");

  //subcategorias
  arbol.agregarSubCat("Electronica", "Celulares");
  arbol.agregarSubCat("Electronica", "Computadoras");
  arbol.agregarSubCat("Ropa", "Hombre");
  arbol.agregarSubCat("Ropa", "Mujer");

  //productos
  arbol.agregarPrd("Celulares", 101, "iPhone 15", 25000);
  arbol.agregarPrd("Celulares", 102, "Samsung S24", 23000);
  arbol.agregarPrd("Computadoras", 103, "MacBook Air", 18000);

  arbol.agregarPrd("Hombre", 201, "Camisa Polo", 500);
  arbol.agregarPrd("Mujer", 202, "Vestido", 800);

  arbol.agregarPrd("Supermercado", 1, "Bolsa Ecologica", 20);

  //prueba de error
  arbol.agregarPrd("Juguetes", 999, "Pelota", 100);
  console.log(" ");

  //mostrar arbol
  arbol.mostrar();

  //listar completo
  console.log(" ");
  arbol.listarCat();

  //listar Electronica
  console.log(" ");
  arbol.listarCat("Electronica");
} catch (error) {
  console.log("Ocurrio un error:", error.message);
}
