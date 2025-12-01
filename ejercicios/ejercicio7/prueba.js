const SistemaArchivos = require("./SistemaArchivos");

try {
  //instanciar arbol
  const arbol = new SistemaArchivos();

  //raiz
  arbol.definirRaiz("Disco C");

  //carpetas
  arbol.agregarDir("Disco C", "Usuarios");
  arbol.agregarDir("Usuarios", "Escritorio");
  arbol.agregarDir("Disco C", "Windows");

  //archivos - Escritorio tiene 15 MB
  arbol.agregarArch("Escritorio", "Tarea.docx", 5);
  arbol.agregarArch("Escritorio", "Foto.png", 10);

  //archivo - Windows tiene 100 MB
  arbol.agregarArch("Windows", "System32.dll", 100);

  //archivo en raiz
  arbol.agregarArch("Disco C", "Log.txt", 50);

  console.log(" ");
  //mostrar arbol
  console.log("Mostrar arbol");
  arbol.mostrar();

  //peso
  console.log("Peso");
  console.log("Escritorio:", arbol.obtenerTamano("Escritorio")); //15 MB

  //peso total
  console.log("Disco C:", arbol.obtenerTamano("Disco C")); // 165
  console.log(" ");

  //listar
  console.log("Listar");

  console.log(" ");

  arbol.listarDir("Usuarios");
  console.log(" ");

  arbol.listarDir("Windows");
  console.log(" ");

  arbol.listarDir("Disco C");
} catch (error) {
  console.log("Ocurrio un error:", error.message);
}
