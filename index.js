// const Receta = require('./models/Receta')

var colors = require('colors')

const { receta1, receta2, chef1, chef2, restaurante} = require('./inicializacion')
const Ingrediente = require ('./models/Ingrediente')
const Chef = require('./models/Chef')




/// RECETAS
//console.log(receta1)
//console.log(receta2)
//receta1.saludar("EL MANJAR")
//receta2.decirReceta()
//receta1.presentarse()



console.log(receta1.nombre_Receta)
console.log(receta1.nombreCompleto.red)


const nuevochef = new Chef(1,"Gordon Ramsay","Reposteria")
console.log(nuevochef)



const ingrediente1 = new Ingrediente(1, "Harina", 50, "gramos")
const ingrediente2 = new Ingrediente(2, "Azucar", 50, "Lbs")
const ingrediente3 = new Ingrediente(3, "Levadura", 6, "Cucharitas")

receta1.decirIngredientes()
receta1.agregarIngrediente(ingrediente1)
receta1.agregarIngrediente(ingrediente2)
receta1.agregarIngrediente(ingrediente3)

receta1.buscarIngredientePorId(2)
receta1.buscarIngredientePorId(1)

receta1.buscarIngredientePorNombre("Azucar")
receta1.buscarIngredientePorNombre("Leche")


console.log("Agregue:",ingrediente1)
ingrediente1.nombre = "2 de harina"
console.log("Luego añadi",ingrediente2)
receta1.actualizarIngrediente(ingrediente1)

receta1.eliminarIngrediente(3)
receta1.decirIngredientes()

//RRestaurante
console.log(restaurante)

restaurante.presentarse("Bienvenido")


