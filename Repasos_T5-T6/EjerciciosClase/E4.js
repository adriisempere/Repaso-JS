class Libro{
    constructor(titulo, autor, ISBN){
        this.titulo = titulo;
        this.autor = autor;
        this.ISBN = ISBN;
    }
}

class Biblioteca {
    constructor(libros){
        this.libros = libros || [];
    }

    añadirLibro(libro){
        this.libros.push(libro);
    }

    buscarPorISBN(isbn){ // Devuelve primer libro coincidente o null
        for (const libro of this.libros) {
            if(libro.ISBN === isbn){
                return libro;
            }
        }
        return null;
    }

    listarPorAutor(autor){ // Devuelve un array con libros del autor
        const librosAutor = [];

        for (const libro of this.libros){
            if(libro.autor === autor){
                librosAutor.push(libro);
            }
        }
        return librosAutor;
    }
}

const biblioteca = new Biblioteca();

// Creamos libros
const l1 = new Libro("El Quijote", "Cervantes", "111");
const l2 = new Libro("Novelas Ejemplares", "Cervantes", "222");
const l3 = new Libro("Harry Potter", "J.K. Rowling", "333");

// Añadimos
biblioteca.añadirLibro(l1);
biblioteca.añadirLibro(l2);
biblioteca.añadirLibro(l3);

// Pruebas
console.log(biblioteca.buscarPorISBN("333")); // Devuelve el objeto Harry Potter
console.log(biblioteca.buscarPorISBN("999")); // Devuelve null

const librosCervantes = biblioteca.listarPorAutor("Cervantes");
console.log(librosCervantes); // Devuelve array con 2 libros