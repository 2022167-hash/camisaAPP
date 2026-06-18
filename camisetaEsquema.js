// Ejemplo de esquema Camiseta (simplificado)
const { Schema, model } = require('mongoose');

const CamisetaSchema = new Schema({
  creador: { type: Schema.Types.ObjectId, ref: 'Usuario' },
  torsoColor: String,
  corbataColor: String,
  cuelloColor: String,
  fechaCreacion: { type: Date, default: Date.now },
  votos: [  ],       // (ver siguiente sección)
  calificacion: { type: Number, default: 0 }
});
const Camiseta = model('Camiseta', CamisetaSchema);
module.exports = Camiseta;