class ProductoSimple {
    constructor(nombre,precio){
        this.nombre = nombre;
        this.precio = precio;
    }
}

class Carrito {
    constructor(){
        this.productos = [];
    }

    añadirProducto(producto, cantidad){
        this.productos.push({producto, cantidad});
    }

    toJSON() {
        return this.productos.map(item => {
            const totalCalculado = item.producto.precio * item.cantidad;
            return {
                nombre: item.producto.nombre,
                total: totalCalculado.toFixed(2) // Formateado a 2 decimales
            };
        });
    }
}

const pera = new ProductoSimple("Pera", 1.5);
const miCarrito = new Carrito();

miCarrito.añadirProducto(pera, 4); // 1.5 * 4 = 6.00
console.log(JSON.stringify(miCarrito)); 
// Salida: [{"nombre":"Pera","total":"6.00"}]