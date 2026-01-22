class Libro{
    #titulo
    #autor
    #año
    #genero

    constructor(titulo, autor, año, genero){
        this.#titulo = titulo;
        this.#autor = autor;
        this.#año = año;
        this.#genero = genero;
    }

    toString(){
        return `Titulo: ${this.#titulo}, Autor: ${this.#autor}, Año: ${this.#año}, Género: ${this.#genero}`;
    }
}

const libro1 = new Libro('La senda del Perdedor', 'Bukowski', '1995', 'Crudo');
const libro2 = new Libro('Noches Blancas', 'Dostoyevski', 1984, 'Romance');
const libro3 = new Libro('Yo, robot', 'Asimov', '1996', 'Ciencia Ficción');
const libro4 = new Libro('El Alquimista', 'Paulo', '1986', 'Filosofía');

console.log(libro1.toString());
console.log(libro2.toString());
console.log(libro3.toString());
console.log(libro4.toString());