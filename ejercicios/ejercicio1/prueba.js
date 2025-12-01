const ArbolDecision = require("../ejercicio1/arbolDecision");

//instancia del arbol
const arbol = new ArbolDecision();

//raiz
const raiz = arbol.insertarRaiz("Es rojo");

//ramas
//Sí
const nodoRojo = arbol.insertarHijoDer(raiz, "Es redonda");
arbol.insertarHijoDer(nodoRojo, null, "Manzana");
arbol.insertarHijoIzq(nodoRojo, null, "Fresa");

//No
const nodoNoRojo = arbol.insertarHijoIzq(raiz, "Es larga");
arbol.insertarHijoDer(nodoNoRojo, null, "Platano");
arbol.insertarHijoIzq(nodoNoRojo, null, "Uva");

//Pruebas

try {
  //Es rojo y redonda = Manzana
  console.log(
    "Roja y redonda:",
    arbol.clasificar({ "Es rojo": true, "Es redonda": true })
  );

  //Es rojo y no redonda = fresa
  console.log(
    "Roja y no redonda:",
    arbol.clasificar({ "Es rojo": true, "Es redonda": false })
  );

  //No es rojo y larga = Platano
  console.log(
    "No roja y larga:",
    arbol.clasificar({ "Es rojo": false, "Es larga": true })
  );

  //No es rojo y no larga = Uva
  console.log(
    "No roja y no larga",
    arbol.clasificar({ "Es rojo": false, "Es larga": false })
  );

  //Recorridos
  console.log("Pre-orden:", arbol.preOrden());
  console.log("In-orden:", arbol.inOrden());
  console.log("Post-orden:", arbol.postOrden());

  //mostrar
  arbol.mostrar();
} catch (error) {
  console.log("Ocurrio un error:", error.message);
}
