const ArbolDependencias = require("../ejercicio5/ArbolProyecto");

try {
  //instancear arbol
  const arbol = new ArbolDependencias();

  //definir tarea raiz
  arbol.definirTareaInicial(1, "Analisis de Requerimientos");

  //ramas diseño y planificacion
  arbol.agregarTarea(1, 2, "Diseño de Arquitectura");
  arbol.agregarTarea(1, 3, "Planificacion de Sprints");

  //diseño - backend y frontend
  arbol.agregarTarea(2, 4, "Desarrollo Backend");
  arbol.agregarTarea(2, 5, "Desarrollo Frontend");

  //backend - DB
  arbol.agregarTarea(4, 6, "Planificacion de Sprints");

  //mostrar
  arbol.mostrar();
  console.log(' ');

  //orden de ejecucion
  console.log('Orden de ejecucion');
  console.log(arbol.ordenEjecucion());
} catch (error) {
  console.log("Ocurrio un error:", error.message);
}
