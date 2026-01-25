let opt;
const prestamos = [];
const catalogo = new Map();

do {
    opt = prompt(`MENÚ DE TAREAS   
1. Añadir libro 
2. Prestar libro 
3. Devolver libro 
4. Ver catálogo 
5. Salir 
Elige una opción (1-5): `);

if(opt === null){
    alert("Operacion cancelada. Volviendo al menú...");
    continue;
}

if(!["1","2","3","4","5"].includes(opt)){
    alert("Opción no reconocida.");
    continue;
}
    switch(opt){
        case "1":
            let t, a, i;

            while(!(t = prompt("Introduce el titulo: "))){
                if(t === null) break
            }
            if(t === null)break;
            
            while(!(a = prompt(`Introduce el autor del libro ${t}: `))){
                if(a === null) break;
            }
            if(a === null) break;

            while(!(i = prompt("Introduce el ISBN del libro: "))){
                if(i === null) break;
            }
            if(i === null) break;
            
            const libro = new Libro(t, a, i);
            catalogo.set(libro.isbn, libro);
            break;

        case "2":
            prestarLibro();
            break;
        case "3":
            devolverLibro();
            break;
        case "4":
            verCatalogo();
            break;
        case "5":
            alert("Saliendo del menú...");
            break;
    }
} while (opt != 5)

// Clases

class Libro {
    constructor(titulo, autor, isbn){
        this.titulo = titulo;
        this.autor = autor;
        this.isbn = isbn;
    }

    toString(){
        return `ISBN: ${this.isbn} || Titulo: ${this.titulo} || Autor: ${this.autor} `;
    }
}

class LibroPrestado extends Libro {
    constructor(titulo, autor, isbn, dniPersona){
        super(titulo, autor, isbn);
        this.dniPersona = dniPersona;
    }

    toString(){
        return `ISBN: ${this.isbn} || Titulo: ${this.titulo} || Autor: ${this.autor} || DNI: ${this.dniPersona}`;
    }
}

// Funciones

function prestarLibro(){
    let isbn = prompt("Introduce el ISBN del libro a prestar: ");

    if(isbn === null) return;

    if(!catalogo.has(isbn)){
        alert("No encontrado");
        return;
    }

    let dni = "";

    while(true){
        dni = prompt("Introduce tu DNI: ");
        if(dni === null) break;

        if(esDNI(dni)){
            break;
        } else {
            alert("El DNI es incorrecto.")
        }
    } 

    function esDNI(dni){
        const esNIF = /^[0-9]{8}[A-Z]$/i;
        return esNIF.test(dni);
    }

    const libroOriginal = catalogo.get(isbn);

    const prestado = new LibroPrestado (
        libroOriginal.titulo,
        libroOriginal.autor,
        libroOriginal.isbn,
        dni
    )

    prestamos.push(prestado);
    catalogo.delete(isbn);

    alert(`Éxito, el libro ${libroOriginal.titulo} ha sido prestado a ${dni}`);
}

function devolverLibro(){
    let isbn = prompt("Introduce el ISBN del libro a devolver: ")

    if(isbn === null) return;

    const index = prestamos.findIndex(libro => libro.isbn === isbn);
    
    if(index === -1){
        alert("Ese libro no ha sido prestado.");
        return;
    }

    let aDevolver = prestamos[index];
    catalogo.set(aDevolver.isbn, new Libro(aDevolver.titulo, aDevolver.autor, aDevolver.isbn));
    prestamos.splice(index, 1);
    alert (`Éxito, el libro ${aDevolver.titulo} a sido devuelto.`)
}

const verCatalogo = () => {
    alert("--- Libros ---");
    catalogo.forEach(libro => alert(libro.toString()));
}