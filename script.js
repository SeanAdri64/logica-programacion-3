// convertir a number el valor solicitado por prompt 
let numero = prompt("Ingresa un número para calcular su factorial:");
numero = Number(numero);
// verificar que sea un número para evitar errores en tu programa
if (isNaN(numero) || numero < 0) {
    console.log("Error: Debes ingresar un número válido mayor o igual a 0.");
    document.getElementById("resultado").textContent =
        "Error: Debes ingresar un número válido mayor o igual a 0.";
} else {
    let factorial = 1;
    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }
    console.log(`El factorial de ${numero} es: ${factorial}`);
    document.getElementById("resultado").textContent =
        `El factorial de ${numero} es: ${factorial}`;
}
