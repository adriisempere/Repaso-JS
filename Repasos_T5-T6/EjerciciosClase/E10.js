console.log(`MENÚ DE TAREAS   
1. Añadir empleado 
2. Ver empleado por DNI 
3. Listar desarrolladores por antigüedad mínima 
4. Salir`);

let opt;
const empleados = new Map();

do {

    opt = prompt("Elige una opción (1-4): ");

    if(opt === null){
        console.log("Operación cancelada. Volviendo al menú");
        continue;
    }

    if(!["1", "2", "3", "4"].includes(opt)){
        console.log("Operación no reconocida.");
        continue;
    }

    switch(opt){
        case "1":
            let n, d, f, tipo;

            while(!(n = prompt("Introduce el nombre"))){
                if(n === null){break;}
                alert("El nombre es obligatorio.");
            }
            if(n === null){break;}

            while(!(d = prompt("Introduce el dni: "))){
                if(d === null){break;}
                alert("El DNI es obligatorio.");
            }
            if(d === null){break;}

            while(!(f = prompt("Introduce la fecha (YYY-MM-DD)"))){
                if(f === null){break;}
                alert("La fecha es obligatoria.")
            }
            if(f === null){break;}

            tipo = prompt("Elige el tipo (desarrollador / gerente): ").toLowerCase();

            if(tipo === null){break;}
            if(tipo === "desarrollador"){
                let lenguajes = prompt("Introduce los lenguajes divididos por comas: ");
                if(lenguajes === null){break;}

                let lenguajesArray = lenguajes.split(",").map(item => item.trim())
                añadirEmpleado(new Desarrollador(n, d, f, lenguajesArray));
            } else if (tipo === "gerente"){
                let departamento = prompt("Introduce el departamento: ");
                if (departamento === null){break;}

                añadirEmpleado(new Gerente(n, d, f, departamento));
            }

            break;
        case "2":
            let dniBusqueda = prompt("DNI del empleado a consultar:");
            if (dniBusqueda !== null) {
                buscarDni(dniBusqueda);
            }
            break;
        case "3":
            let años = prompt("Antigüedad mínima (años):");
            if (años === null) break;
            
            // Validamos que sea un número
            if (isNaN(años) || años.trim() === "") {
                alert("Por favor, introduce un número válido.");
            } else {
                listarPorAntiguedad(parseInt(años));
            }
            break;
        case "4":
            console.log("Saliendo...");
            break;
    }

} while (opt != 4)

function añadirEmpleado(empleado) {
    // Usamos el getter getDni() porque la propiedad es privada #
    if (empleados.has(empleado.getDni())) {
        alert("DNI ya registrado");
    } else {
        empleados.set(empleado.getDni(), empleado);
        console.log(`El empleado ${empleado.getNombre()} ha sido añadido.`);
    }
}

function buscarDni(dni) {
    if (!empleados.has(dni)) {
        alert("Empleado no registrado");
        return null;
    }
    const emp = empleados.get(dni);
    console.log(emp.toString()); // Usamos nuestro toString()
    return emp;
}

function listarPorAntiguedad(minAños) {
    console.log(`-- Desarrolladores con más de ${minAños} años --`);
    const lista = Array.from(empleados.values()).filter(emp => {
        return emp instanceof Desarrollador && emp.getAntiguedad() >= minAños;
    });

    if (lista.length === 0) {
        console.log("No se han encontrado registros.");
    } else {
        lista.forEach(dev => console.log(dev.toString()));
    }
}

// Clase base Empleado
class Empleado {
    #nombre
    #dni
    #fechaIngreso

    // Constructor
    constructor(nombre, dni, fechaIngreso){
        this.#nombre = nombre;
        this.#dni = dni;
        this.#fechaIngreso = new Date(fechaIngreso);
    }

    // Getter y toString
    getNombre(){return this.#nombre;}
    getDni(){return this.#dni;}
    getAntiguedad(){
        const hoy = new Date().getFullYear();
        return hoy - this.#fechaIngreso.getFullYear();
    }
    toString(){
        return `Nombre: ${this.#nombre} || DNI: ${this.#dni} || Antiguedad: ${this.getAntiguedad()} años.`
    }
}

// Clase Desarrollador extiende Empleado
class Desarrollador extends Empleado{

    // Constructor
    constructor(nombre, dni, fechaIngreso, lenguajes){
        super(nombre,dni,fechaIngreso);
        this.lenguajes = lenguajes || [];
    }

    toString(){
        return `${super.toString()} | Rol: Desarrollador | Lenguajes: ${this.lenguajes.join(", ")}`;
    }
}

// Clase Gerente extiende Empleado
class Gerente extends Empleado {

    // Constructor
    constructor(nombre,dni,fechaIngreso,departamento){
        super(nombre,dni,fechaIngreso);
        this.departamento = departamento;
    }

    toString(){
        return `${super.toString()} | Rol: Gerente | Dept: ${this.departamento}`;
    }
}