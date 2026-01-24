class Alumno {
    constructor(nombre,notas){
        this.nombre = nombre;
        this.notas = notas || [];
    }

    calcularMedia(){
        if (this.notas.length === 0) return 0; //Si no hay notas devuelve 0

        const sumaTotal = this.notas.reduce((acumulador, notaActual) => {
            return acumulador + notaActual;
        }, 0);

        const media = sumaTotal / this.notas.length;

        return media;
    }

    toString(){
        return `${this.nombre} - Media: ${this.calcularMedia()}`;
    }

    static fromJSON(cadenaJSON){
        const objeto = JSON.parse(cadenaJSON);
        return new Alumno(objeto.nombre, objeto.notas);
    }
}

const jsonRecibido = '{"nombre":"Luis","notas":[8,7,9]}';
const alumnoLuis = Alumno.fromJSON(jsonRecibido);

console.log(alumnoLuis.toString());