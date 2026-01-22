class Producto {
    #nombre
    #precio
    #categoria
    #stock

    //Quise hacerlo si o si con atributos privados

    constructor(nombre, precio, categoria, stock){
        this.#nombre = nombre;
        this.#precio = precio;
        this.#categoria = categoria;
        this.#stock = stock;
    }

    get nombre(){return this.#nombre;}
    get precio(){return this.#precio}
    get categoria(){return this.#categoria}
    get stock(){return this.#stock}

    //Con éste método lo convierto en JSON y la consola puede leerlo
    toJSON() {
        return {
            nombre: this.#nombre,
            precio: this.#precio,
            categoria: this.#categoria,
            stock: this.#stock
        };
    }
}

// Añado todos los objetos en un array
const arr = [
    new Producto("Monitor", 199, "Periférico", 15),
    new Producto("Silla Gamer", 156, "Mueble", 5),
    new Producto("Pendrive", 15, "Almacenamiento", 35),
    new Producto("Ratón", 56, "Periférico", 20),
    new Producto("Teclado", 29, "Periférico", 20),
    new Producto("Tarjeta Gráfica", 600, "Componente", 10),
    new Producto("Disco M.2", 120, "Componente/Almacenamiento", 15),
    new Producto("Disco SSD", 79, "Componente/Almacenamiento", 15)
]

// Hace una copia de mi array con los datos publicos
console.log(arr.map(p => p.toJSON()));