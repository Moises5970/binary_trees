//dos nodos ya que se debe diferencia entre archivos y dierctrios
class Archivo{
    constructor(nombre, tamano){
        this.nombre = nombre;
        this.tamano = tamano;
    }
}

class Directorio{
    constructor(nombre){
        this.nombre = nombre;
        this.subdirectorios = []; //carpetas hijas
        this.archivos =[]; //archivos en la carpeta
    }
}

module.exports = {Archivo, Directorio};