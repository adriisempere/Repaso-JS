//Creo la clase
class Persona {
    #nombre
    #edad

    constructor(nombre,edad){
        this.#nombre = nombre;
        this.#edad = edad;
    }

    saludo(){
        return `Hola, soy ${this.#nombre} y tengo ${this.#edad}`
    }
}

//Persona creada con notacion literal
const personaLiteral = {
    nombre: "Ana",
    edad: 14
}

//Instancio un objeto de la clase Persona
const personaClase = new Persona("Marcos", 16);

console.log("Literal: ", personaLiteral)

//Al hacerlo asi con atributos privados esconde los datos
console.log("Clase: ", personaClase);
console.log("Clase con método: ", personaClase.saludo())