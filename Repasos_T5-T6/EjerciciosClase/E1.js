class Producto {
    #nombre
    #precioBase
    #iva

    constructor(nombre, precioBase, iva = 21) {
        if (typeof nombre != "string"){
            console.error("El nombre debe ser tipo String");
            this.#nombre = "Sin nombre";
        } else {
            this.#nombre = nombre;
        }

        if(typeof precioBase != "number"){
            console.error("El Precio debe ser tipo numero");
            this.#precioBase = 0;
        } else {
            this.#precioBase = precioBase;
        }

        this.#iva = iva;
    }

    //Getters
    get nombre(){
        return this.#nombre;
    }

    precioFinal(){
        const precioFinal = this.#precioBase + (this.#precioBase * (this.#iva / 100));
        return precioFinal.toFixed(2); // 2 decimales
    }

    aplicarDescuento(porcentaje){
        if(porcentaje < 0 || porcentaje > 100){
            console.error("Descuento entre 0 - 100");
            return;
        } else {
            const precioDescuento = (this.#precioBase * porcentaje) / 100;
            this.#precioBase -= precioDescuento;
        }
    }

    verInfo(){
        return (`Producto: ${this.#nombre} | Precio: ${this.precioFinal()}`);
    }
}

const pc = new Producto("Portátil", 1000);
console.log(pc.verInfo()); // "Nombre: Portátil — Precio con IVA: 1210.00 €"

pc.aplicarDescuento(10); // Descontamos 10% de 1000 -> Base ahora es 900
console.log(pc.verInfo()); // "Nombre: Portátil — Precio con IVA: 1089.00 €"