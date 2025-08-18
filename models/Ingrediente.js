class Ingrediente {
    id = 0
    nombre
    cantidad = 0
    unidadDeMedida = ""

    constructor(id, nombre, cantidad, unidadDeMedida) {
        this.id = id
        this.nombre = nombre
        this.cantidad = cantidad
        this.unidadDeMedida = unidadDeMedida
    }
}

module.exports = Ingrediente