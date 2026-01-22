class Persona{
    #nombre
    #edad

    //constructor
    constructor(nombre,edad){
        this.#nombre = nombre;
        this.#edad = edad;
    }

    toString(){
        return (`${this.#nombre} tiene ${this.#edad} años`);
    }
}

const persona1 = new Persona('Ana', 18)
const persona2 = new Persona ('Raul', 23)
const persona3 = new Persona ('Pablo', 21)

console.log(persona1.toString())
console.log(persona2.toString())
console.log(persona3.toString())