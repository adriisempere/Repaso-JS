let opt;
let tareas = new Map();

do {
    opt = prompt(`MENÚ DE TAREAS ÁGILES   
1. Añadir tarea   
2. Cambiar estado de tarea   
3. Listar tareas por responsable   
4. Salir   
Elige una opción (1-4):`)

if(opt === null){
    alert("Operación cancelada. Volviendo al menú...");
    continue;
}

if(!["1", "2", "3", "4"].includes(opt)){
    alert("Opción no reconocida.");
    continue;
}

switch (opt){
    case "1":
        añadirTarea()
        break;
    case "2":
        cambiarEstado()
        break;
    case "3":
        listarResponsable()
        break;
    case "4":
        alert("Saliendo...");
        break;
}

} while (opt != 4)

    // Modelo de objetos

    class Tarea {
        #id
        #titulo
        #responsable
        #fechaCreacion
        #estado

        constructor(id, titulo, responsable, fechaCreacion, estado){
            this.#id = id;
            this.#titulo = titulo;
            this.#responsable = responsable;
            this.#fechaCreacion = fechaCreacion;
            this.#estado = estado;
        }

        //getters
        getId() {return this.#id}
        getTitulo() {return this.#titulo}
        getResponsable() {return this.#responsable}
        getEstado() {return this.#estado}

        avanzarEstado(){
            if (this.#estado === "por hacer"){
                this.#estado = "en progreso";
            } else if (this.#estado === "en progreso"){
                this.#estado = "terminada";
            } else if (this.#estado === "terminada"){
                console.warn("La tarea ya está terminada.");
            }
        }

        toString(){
            return `${this.#id} | ${this.#titulo} - ${this.#responsable} | ${this.#estado}`;
        }
    }

    class TareaDocumentacion extends Tarea {
        #tipoDocumento
        constructor(id, titulo, responsable, fechaCreacion, estado, tipoDocumento){
            super(id, titulo, responsable, fechaCreacion, estado);
            this.#tipoDocumento = tipoDocumento;
        }

        toString(){
            return `${super.toString()} | ${this.#tipoDocumento}`;
        }
    }

    class TareaTecnica extends Tarea {
        #lenguaje
        constructor(id, titulo, responsable, fechaCreacion, estado, lenguaje){
            super(id, titulo, responsable, fechaCreacion, estado);
            this.#lenguaje = lenguaje;
        }

        toString(){
            return `${super.toString()} | ${this.#lenguaje}`;
        }
    }

    let contadorID = 1;
    let estado = "por hacer";
    function añadirTarea(){
        let tipo, titulo, responsable, detalle;
        let fechaCreacion = new Date().toLocaleDateString();

        while(true){
            tipo = prompt("Indica el tipo de tarea ('técnica' o 'documentación'): ");
            if(tipo === null) continue;

            tipo = tipo.toLowerCase().trim();

            if(tipo !== "técnica" && tipo !== "documentación"){
                alert("Debes escribir una de las dos.");
                continue;
            }

            alert("Tipo de tarea guardado.")
            break;
        }

        while(true){
            titulo = prompt("Introduce el titulo de la tarea: ");
            if(titulo.trim() === ""){
                alert("El titulo no puede estar vacío");
                continue;
            }

            if(titulo.length < 5){
                alert("El titulo debe tener 5 o más caracteres.");
                continue;
            }

            alert("Titulo guardado correctamente.")
            break;
        }

        while(true){
            responsable = prompt("Introduce el responsable: ");
            if(responsable === null) return;

            if(responsable.trim() === ""){
                alert("No puedes dejar el responsable vacío.")
                continue;
            }

            if(responsable.length < 2){
                alert("El responsable debe tener al menos 2 caracteres.");
                continue;
            }

            break;
        }

        while(true){
            if(tipo === "técnica"){
                detalle = prompt("Introduce el lenguaje: ");
                if (detalle === null) return;

                if(detalle.trim() === ""){
                    alert("Debes introducir un lenguaje.");
                    continue;
                }

                break;
            } else {
                detalle = prompt("Introduce el tipo ('manual', 'api', 'guía'): ");
                if(detalle === null) return;

                if(detalle.trim() === ""){
                    alert("No puedes dejar el tipo vacío.");
                    continue;
                }

                if(detalle !== "manual" && detalle !== "api" && detalle !== "guía"){
                    alert("Debes introducir un tipo válido.")
                    continue;
                }

                break;
            }
        }

        let prefijo = (tipo === "técnica") ? "TK" : "DOC";
        let idUnico = `${prefijo}-${contadorID}`;

        alert(`Tarea creada:\nID: ${idUnico}\nTipo: ${tipo}\nTítulo: ${titulo}`);

        contadorID++;

        if(tipo === "técnica"){
            tareas.set(idUnico, new TareaTecnica(idUnico, titulo, responsable, fechaCreacion, estado, detalle));
        } else {
            tareas.set(idUnico, new TareaDocumentacion(idUnico, titulo, responsable, fechaCreacion, estado, detalle));
        }

        alert("Tarea añadida correctamente.")
    }

    function cambiarEstado(){
        let idTarea;

        while(true){
            idTarea = prompt("Introduce el ID de la tarea.");
            if(idTarea === null) return;

            if(!tareas.has(idTarea)){
                alert("Tarea no encontrada")
                continue;
            }

            let tarea = tareas.get(idTarea);
            alert(`El estado actual de ésta tarea es ${tarea.estado}`);

            tarea.avanzarEstado()

            alert(`Nuevo estado: ${tarea.estado}`);

            break;
        }
    }

    function listarResponsable(){
        
    }