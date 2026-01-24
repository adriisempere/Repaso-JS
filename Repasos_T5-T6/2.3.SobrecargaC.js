class Rectangulo{
    //Realmente no existe la sobrecarga como tal en JS pero así la simulo.
    constructor(ancho, alto){
        if (ancho === undefined && alto === undefined){
            this.ancho = 1;
            this.alto = 1;
        } else if (alto === undefined){
            this.ancho = ancho;
            this.alto = ancho;
        } else {
            this.ancho = ancho;
            this.alto = alto;
        }
    }

    mostrar(){
        console.log(`Rectángulo: ${this.ancho}, Alto: ${this.alto} | Área = ${this.ancho * this.alto}`);
    }
}

const porDefecto = new Rectangulo();
porDefecto.mostrar();
const conAncho = new Rectangulo(5);
conAncho.mostrar();
const conAmbas = new Rectangulo(10,2);
conAmbas.mostrar();
