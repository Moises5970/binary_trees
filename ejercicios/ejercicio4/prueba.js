const ArbolPrioridadAVL = require("../ejercicio4/ArbolPrioridadAVL");

//instanciar arbol
const ArbolAVL = new ArbolPrioridadAVL();

//ingresar tareas
const tareas = [
  { id: 9, descripcion: "lavoratorio AVL", prioridad: 2 },
  { id: 6, descripcion: "Examen Calc.", prioridad: 3 },
  { id: 3, descripcion: "Trabajo area", prioridad: 5 },
  { id: 2, descripcion: "14 de diciembre", prioridad: 15 },
  { id: 10, descripcion: "lavar", prioridad: 6 },
];

//en vez de for
tareas.forEach((t) => ArbolAVL.insertar(t.id, t.descripcion, t.prioridad));

try {
  //agregar nueva tarea
  ArbolAVL.insertar(5, "Lab", 20);

  //mostrar
  console.log("Mostrar");
  ArbolAVL.mostrar();

  //listado en descendente
  console.log("Lista descendente");
  console.log(ArbolAVL.listarPrioridadDesc());
  console.log(" ");

  //extraer la tarea de mayor prioridad
  console.log("Tarea de mayor prioridad");
  console.log(ArbolAVL.extraerMax());
  console.log(" ");

  //eliminar
  ArbolAVL.eliminarPorPrioridad(6);
  ArbolAVL.eliminarPorPrioridad(5);
  console.log(ArbolAVL.listarPrioridadDesc());

  //mostrar
  console.log("Mostrar");
  ArbolAVL.mostrar();
} catch (error) {
  console.log("Ocurrio un error:", error.message);
}
