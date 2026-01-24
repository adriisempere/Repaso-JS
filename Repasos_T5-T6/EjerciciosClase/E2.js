class Vehiculo {
    constructor(marca, modelo, año){
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }

    getEdad(){
        const fechaHoy = new Date().getFullYear() //Año con 4 digitos
        console.log (`El vehiculo tiene ${fechaHoy - this.año} años.`);
    }

    arrancar(){
        console.log ('El vehiculo ha arrancado');
    }

    detener(){
        console.log ('El vehiculo se ha detenido');
    }
}

class Coche extends Vehiculo {
    constructor(marca, modelo, año, puertas){
        super(marca,modelo,año);
        this.puertas = puertas;
    }

    abrirMaletero(){
        console.log (`El maletero del coche está abierto`);
    }
}

class Moto extends Vehiculo {
    constructor(marca,modelo,año,tipo){
        super(marca,modelo,año);
        this.tipo = tipo;
    }

    hacerCaballito(){
        console.log ('Estoy haciendo un caballito con la moto');
    }
}

const miCoche = new Coche("Tesla", "Model 3", 2022, 5);
console.log(miCoche instanceof Vehiculo);
miCoche.arrancar();
