class Calculadora {
    sumar(a,b){
        return (`El resultado de la suma es: ${a + b}`);
    }

    restar(a,b){
        return (`El resultado de la resta es ${a-b}`);
    }

    multiplicar(a,b){
        return (`El resultado de la multiplicacion es: ${a*b}`);
    }

    dividir(a,b){
        if(a === 0|| b === 0){
            return("No se puede dividir por 0");
        } else {
            return (`El resultado de la división es ${a/b}`);
        }
    }
}

const miCalculadora = new Calculadora();

console.log("Suma: ", miCalculadora.sumar(10,5));
console.log("División: ", miCalculadora.dividir(10,2));
console.log("División error: ", miCalculadora.dividir(10,0));