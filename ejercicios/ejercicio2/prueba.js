const ArbolExpresionBooleana = require("../ejercicio2/ArbolExpresionBooleana");

//instanciar el arbol
const arbol = new ArbolExpresionBooleana();
const arbol2 = new ArbolExpresionBooleana();

try {
  //          (true AND false) OR true
  console.log("(true AND false) OR true");
  //raiz = OR
  const raiz1 = arbol.insertarRaiz("OR");
  //AND
  const nodoAnd = arbol.insertarHijoIzq(raiz1, "AND");
  //true AND false
  arbol.insertarHijoIzq(nodoAnd, true);
  arbol.insertarHijoDer(nodoAnd, false);
  //true
  arbol.insertarHijoDer(raiz1, true);
  console.log("Resultado", arbol.evaluar());
  //Recorridos
  console.log("Pre-orden:", arbol.preOrden());
  console.log("In-orden:", arbol.inOrden());
  console.log("Post-orden:", arbol.postOrden());
  arbol.mostrar();

  console.log(" ");

  //          (true OR false) AND (NOT false)
  console.log("(true OR false) AND (NOT false)");
  //raiz = AND
  const raiz2 = arbol2.insertarRaiz("AND");
  //true OR false
  const nodoOr = arbol2.insertarHijoIzq(raiz2, "OR");
  arbol2.insertarHijoIzq(nodoOr, true);
  arbol2.insertarHijoDer(nodoOr, false);
  //NOT false
  const nodeNot = arbol2.insertarHijoDer(raiz2, "NOT");
  arbol2.insertarHijoIzq(nodeNot, false);
  console.log("Resultado", arbol2.evaluar());
  //Recorridos
  console.log("Pre-orden:", arbol2.preOrden());
  console.log("In-orden:", arbol2.inOrden());
  console.log("Post-orden:", arbol2.postOrden());
  arbol2.mostrar();
} catch(error) {
  console.log("Ocurrio un error:", error.message);
}
