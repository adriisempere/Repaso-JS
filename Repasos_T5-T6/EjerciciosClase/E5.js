class Figura {
    calcularArea(){
        throw new Error ("Error, debe implementarse en subclases");
    }
}

class Circulo extends Figura {
    constructor(radio){
        super()
        this.radio = radio;
    }

    calcularArea(){
        return Math.PI * Math.pow(this.radio, 2);
    }
}

class Rectangulo extends Figura {
    constructor(ancho, alto){
        super();
        this.ancho = ancho;
        this.alto = alto;
    }

    calcularArea(){
        return this.ancho * this.alto;
    }
}

const misFiguras = [
    new Circulo(5),
    new Rectangulo(10, 5),
    new Circulo(2)
];

misFiguras.forEach(figura => {
    console.log(`Área de la figura: ${figura.calcularArea().toFixed(2)}`);
});