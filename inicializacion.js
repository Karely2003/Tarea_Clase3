const Receta = require('./models/Receta')

const Chef = require('./models/Chef')
const Restaurante = require('./models/Restaurante')

const chef1 = new Chef(1, "Gordon Ramsay", "Cocina Británica")
const chef2 = new Chef(2, "Nigella Lawson", "Repostería")


const receta1 = new Receta(1, "Pastel de Chocolate", "Mezclar ingredientes y hornear", "60 minutos");
const receta2 = new Receta(2, "Tortilla Española", "Batir huevos y freir", "20 minutos")


const restaurante = new Restaurante(1,"Pastel de tres Leche", 20000, "agregar harina, leche, azucar",15 )


module.exports = { receta1, receta2, chef1, chef2, restaurante }