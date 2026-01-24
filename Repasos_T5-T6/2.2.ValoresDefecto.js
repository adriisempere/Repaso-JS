class Coche {
    constructor(marca, modelo, color = "blanco", ano = "año actual"){
        this.marca = marca;
        this.modelo = modelo;
        this.color = color;
        this.ano = ano;
    }
}

const coche = new Coche("Audi", "A6");
console.log(coche);