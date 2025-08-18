//Clases -POO.
class Receta {
    // Propiedades - Atributos
    id = 0
    nombre_Receta = "Plato Genérico"
    instrucciones = ""
    tiempoDePreparacion  = 0
    ingredientes = [
        //Arroz
        //pimientos
        //pollo
        //chile dulce
        //cebolla
    ]

    // Constructor
    constructor(id, nombre_Receta, instrucciones, tiempoDePreparacion){
        this.id = id
        this.nombre_Receta = nombre_Receta
        this.instrucciones = instrucciones
        this.tiempoDePreparacion = tiempoDePreparacion
    }

    get nombreCompleto(){
        return `${this.nombre_Receta}`
    }

    // Métodos - Funciones
    saludar(nombreRestaurante){
        console.log(`Bienvenido ${nombreRestaurante}, te presento la receta: ${this.nombreCompleto}`)
    }

    decirReceta(){
        console.log(`La Receta es: ${this.nombre_Receta}`)
    }

    presentarse(nombreRestaurante){
        this.saludar(nombreRestaurante)
        this.decirReceta()
    }
  
    // CRUD 

    // Create - Crear
    agregarIngrediente(ingrediente){
        console.log(`Agregando el ingrediente,con id ${ingrediente.id}, ${ingrediente.nombre},  cantidad de ${ingrediente.cantidad}, ${ingrediente.unidadDeMedida}`)
        this.ingredientes.push(ingrediente)
    }

    // Read - Leer / Buscar
    decirIngredientes(){
        console.log("Los ingredientes son:")
        if(this.ingredientes.length === 0){
            console.log("No tiene ingredientes.")
            return
        } 
        this.ingredientes.forEach((elemento, i) => console.log(`${elemento.id}. ${elemento.nombre} - ${elemento.cantidad} ${elemento.unidadDeMedida}`))
    }

    // Buscar por id
    buscarIngredientePorId(id){
        const ingrediente = this.ingredientes.find(elemento => elemento.id === id)
        if(ingrediente){
            console.log(`Encontrado el ingrediente con id ${ingrediente.id}: ${ingrediente.nombre}`)
        } else {
            console.log(`No se encontro ningun ingrediente con el id ${id}`)
        }
    }

    // Buscar por nombre
    buscarIngredientePorNombre(nombre){
        const ingredientesFiltrados = this.ingredientes.filter(elemento => elemento.nombre === nombre)
        if(ingredientesFiltrados.length > 0){
            console.log(`Ingredientes con el nombre: ${nombre}`)
            console.log(`-------------------------------------`)
            ingredientesFiltrados.forEach(elemento => {
                console.log(`Id ${elemento.id}: ${elemento.cantidad} ${elemento.unidadDeMedida}`)
            })
        } else {
            console.log(`No se encontraron ingredientes con el nombre ${nombre}`)
        }
    }

    // Update - Actualizar
    actualizarIngrediente(ingredienteActualizado){
        let resultado = this.ingredientes.find(ingrediente => ingrediente.id === ingredienteActualizado.id)
        if(resultado){
            resultado = ingredienteActualizado
            console.log(`Modificado el ingrediente con id ${ingredienteActualizado.id}`)
        } else {
            console.log(`No se encontro ningun ingrediente con el id ${id}`)
        }
    }

    // Delete - Eliminar
    eliminarIngrediente(id){
        this.ingredientes = this.ingredientes.filter(ingrediente => ingrediente.id !== id)
        console.log(`Se elimino el ingrediente con id ${id}`)
    }
}

module.exports = Receta
