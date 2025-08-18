const Receta = require("./Receta")


class Restaurante extends Receta {
    nombre_Restaurante = ""
    horasOperacion = 10
    Renta_mes = 20000

   constructor(id, nombre_Receta,renta, instrucciones,tiempoDePreparacion){
    super(id,nombre_Receta, instrucciones,tiempoDePreparacion)
    this.Renta_mes = renta
    this.nombre_Restaurante = "Manjares"
   }
    

    // Metodos
    operar(horas){
        this.horasOperacion = this.horasOperacion + horas
        console.log(`El restaurante ha operado ${horas} horas, con un total de ${this.horasOperacion} horas operadas`)
    }

    pagar(){
        const Renta =  this.Renta_mes * this.horasOperacion
        console.log(`El restaurante ha ganado ${this.horasOperacion} horas de operacion, para pagar un total de L${Renta.toFixed(2)}`)
        this.horasOperacion = 0
    }
}

module.exports = Restaurante
