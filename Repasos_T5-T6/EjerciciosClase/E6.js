class Validador{
    // Los simbolos ^ y $ indican donde empieza y donde termina el patrón.
    static esEmail(cadena){
        const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return emailRegex.test(cadena);
    }

    static esNIF(cadena){
        const esNIF = /^[0-9]{8}[A-Z]$/i;
        // Cadena que contiene 8 dígitos numéricos del "0" al "9". Y después una letra mayuscula de la "A" a la "Z"
        return esNIF.test(cadena);
    }

    static esTLF(cadena){
        const esTLF = /^[678]\d{8}$/;
        // Cadena que empieza por 6-7 o 9 y luego 8 dígitos numéricos.
        return esTLF.test(cadena);
    }
}

console.log(Validador.esEmail("test@gmail.com")); // true
console.log(Validador.esNIF("12345678Z"));        // true
console.log(Validador.esTLF("812345678"));   // true (ahora sí, por el 8 inicial)
console.log(Validador.esTLF("912345678"));   // false (según el enunciado)