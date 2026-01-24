class Triangulo {
    constructor(base,altura,area){
        this.base = base;
        this.altura = altura;
        this.area = base * altura;
    }

    mostrar(){
        console.log(`La base es: ${this.base} y la altura es ${this.altura} | Área = ${this.area}`);
    }
}

const triangulo = new Triangulo(5,6);
triangulo.mostrar();