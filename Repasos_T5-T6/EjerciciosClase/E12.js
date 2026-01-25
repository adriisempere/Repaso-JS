let opt;
const mascotas = new Map();

do {
    opt = prompt(`MENÚ VETERINARIA   
1. Registrar mascota   
2. Buscar mascota por chip   
3. Listar mascotas por especie y edad mínima   
4. Salir   
Elige una opción (1-4): `)

if(opt === null){
    alert("Operación cancelada. Volviendo al menú...");
    continue;
}

if(!["1", "2", "3", "4"].includes(opt)){
    alert("Opción no reconocida.")
    continue;
}

switch(opt){
    case "1":
        registrarMascota();
        break;
    case "2":
        buscarPorChip();
        break;
    case "3":
        listarEYE();
        break;
    case "4":
        alert("Saliendo...");
        break;
}

} while (opt != "4");

class Mascota{
    #nombre
    #chip
    #especie
    #añoNacimiento

    constructor(nombre, chip, especie, añoNacimiento){
        this.#nombre = nombre;
        this.#chip = chip;
        this.#especie = especie;
        this.#añoNacimiento = Number(añoNacimiento);
    }

    // Getters
    getChip(){return this.#chip;}
    getEdad(){
        const hoy = new Date();
        return hoy.getFullYear() - this.#añoNacimiento;
    }
    getNombre(){return this.#nombre;}
    getEspecie(){return this.#especie;}

    toString(){
        return `Nombre: ${this.#nombre} || Edad: ${this.getEdad()} || Chip: ${this.#chip} || Especie: ${this.#especie}`;
    }
}

class Perro extends Mascota{
    constructor(nombre, chip, especie, añoNacimiento, raza){
        super(nombre, chip, especie, añoNacimiento);
        this.raza = raza;
    }

    toString() {
        return `${super.toString()} || Raza: ${this.raza}`;
    }
}

class Gato extends Mascota{
    constructor(nombre,chip,especie,añoNacimiento,esExterior){
        super(nombre,chip, especie, añoNacimiento);
        this.esExterior = esExterior;
    }

    toString() {
        return `${super.toString()} || Es de exterior: ${this.esExterior}`;
    }
}

function registrarMascota(){
    let nombre;
    let especie;
    let chip;
    let añoNacimiento;
    let raza;
    let esExterior;
    let hoy = new Date();

    while(true){
        especie = prompt("Introduce la especie ('perro' o 'gato'): ");
        if(especie === null) break;

        if(especie === "perro"){
            nombre = prompt("Introduce el nombre: ");
            if (nombre === null) break;

            chip = prompt("Introduce número de chip: ");
            if (chip === null) break;
            if(mascotas.has(chip)){
                alert("El chip ya está registrado, pruebe de nuevo.");
                continue;
            }

            raza = prompt("Introduce la raza del perro: ");
            if (raza === null) break;

            añoNacimiento = prompt("Introduce su año de nacimiento: (YYYY)");
            if(añoNacimiento === null) break;
            if(añoNacimiento > hoy.getFullYear()){
                alert("El año no puede ser mayor que el actual. Pruebe de nuevo.");
                continue;
            }

            mascotas.set(chip, new Perro(nombre, chip, especie, añoNacimiento, raza));
            alert("Perro registrado correctamente.")
            break;

        } else if (especie === "gato"){
            nombre = prompt("Introduce el nombre: ");
            if (nombre === null) break;

            chip = prompt("Introduce número de chip: ");
            if (chip === null) break;
            if(mascotas.has(chip)){
                alert("El chip ya está registrado, pruebe de nuevo.");
                continue;
            }

            añoNacimiento = prompt("Introduce su año de nacimiento: (YYYY)");
            if(añoNacimiento === null) break;
            if(añoNacimiento > hoy.getFullYear()){
                alert("El año no puede ser mayor que el actual. Pruebe de nuevo.");
                continue;
            }

            esExterior = confirm("¿Es un gato de exterior?");

            mascotas.set(chip, new Gato(nombre, chip, especie, añoNacimiento, esExterior));
            alert("Gato registrado correctamente.")
            break;
        } else {
            alert("Opcion introducida no válida.");
            continue;
        }
    }
}

function buscarPorChip(){
    let chip = prompt("Introduce el chip de la mascota: ");
    if(chip === null) return;
    let encontrada = mascotas.get(chip);

    if (encontrada){
        alert(`${encontrada.toString()}`);
    } else {
        alert(`Mascota no encontrada.`)
    }
}

function listarEYE(){
    let especie = prompt("Introduce especie ('perro','gato','todas'): ");
    if(especie === null) return;
    especie = especie.toLowerCase(); // ¡Recuerda reasignar el valor!

    let edadMinima = prompt("Introduce la edad mínima (numero): ");
    if(edadMinima === null) return;
    edadMinima = Number(edadMinima);

    let listaMascotas = Array.from(mascotas.values());

    let resultados = listaMascotas.filter(m => {
        const cumpleEdad = m.getEdad() >= edadMinima;
        const cumpleEspecie = (especie === "todas") || (m.getEspecie().toLowerCase() === especie);
        return cumpleEdad && cumpleEspecie;
    });

    if (resultados.length === 0) {
        alert("No se encontraron mascotas que cumplan los criterios.");
    } else {
        let mensaje = "--- RESULTADOS ---\n";
        resultados.forEach(m => mensaje += m.toString() + "\n");
        alert(mensaje);
    }
}