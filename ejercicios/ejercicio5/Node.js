class TareaProyecto{
    constructor(id, nombre){
        this.id = id;
        this.nombre = nombre;
        this.dependencias = [];
        this.siguientes = [];
    }
}

module.exports = TareaProyecto;