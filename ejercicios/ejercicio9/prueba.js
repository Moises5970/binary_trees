const ArbolContacto = require("../ejercicio9/ArbolContacto");

//cada vez que hago att+shift+f, el codigo se acomoda de esa forma
try {
  //instanciar arbol
  const arbol = new ArbolContacto();

  //inserta contactos
  const contactos = [
    {
      id: 50,
      nombre: "Carlos",
      telefono: "555-1234",
      correo: "carlos@email.com",
    },
    { id: 30, nombre: "Ana", telefono: "555-0001", correo: "ana@email.com" },
    { id: 70, nombre: "Luis", telefono: "555-9999", correo: "luis@email.com" },
    { id: 20, nombre: "Zoe", telefono: "555-8888", correo: "zoe@email.com" },
    { id: 40, nombre: "Beto", telefono: "555-4444", correo: "beto@email.com" },
    {
      id: 60,
      nombre: "Diana",
      telefono: "555-6666",
      correo: "diana@email.com",
    },
    {
      id: 80,
      nombre: "Elena",
      telefono: "555-7777",
      correo: "elena@email.com",
    },
  ];

  //insertar
  contactos.forEach((c) =>
    arbol.insertar(c.id, c.nombre, c.telefono, c.correo)
  );

  //mostrar arbol
  console.log("Arbol");
  arbol.mostrar();
  console.log(" ");

  //buscar por nombre
  console.log("Buscar");
  console.log(arbol.buscarNombre("Ana"));
  console.log(arbol.buscarNombre("Beto"));
  console.log(" ");

  //lista en orden alfabetico
  console.log("Lista en orden alfabetico");
  arbol.listaAlfa();
} catch (error) {
  console.log("Ocurrio un error:", error.message);
}
