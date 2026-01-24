class CuentaBancaria{
    constructor(numeroCuenta, saldoInicial){
        //Lo convierto a string y usamos expresion regular
        //Exactamente 10 dígitos, sólo numeros.
        const cuentaStr = String(numeroCuenta);
        if(cuentaStr.length !== 10 || !/^\d+$/.test(cuentaStr)){
            throw new Error("El numero de cuenta debe tener exactamente 10 dígitos numéricos.");
        }

        //Valido Saldo inicial
        if(saldoInicial < 0){
            throw new Error("El saldo inicial no puede ser menor que 0");
        }

        this.numeroCuenta = numeroCuenta;
        this.saldoInicial = saldoInicial;

        console.log(`Cuenta ${this.numeroCuenta} creada con éxito. Saldo : ${this.saldoInicial}`);
    }
}

try {
    const miCuenta = new CuentaBancaria("1234567890", 100);
} catch (error){
    console.error(error.message);
}

try {
    const cuentaErronea = new CuentaBancaria("1234", 50);
} catch (error) {
    console.error(error.message);
}

try {
    const saldoErroneo = new CuentaBancaria("0987654321", -5);
} catch (error) {
    console.error(error.message);
}