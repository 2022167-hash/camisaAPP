const mongoose = require('mongoose');
const uri = 'mongodb+srv://2022167_db_user:TAeJ83YKyLj3qrcu@cluster0.4tvtzmg.mongodb.net/?appName=Cluster0';
async function conectarBD() {
try {
await mongoose.connect(uri);
console.log('Conectado correctamente a MongoDB Atlas con Mongoose');
} catch (error) {
console.log('Error conectando con Mongoose:', error.message);
}
}
module.exports = conectarBD;