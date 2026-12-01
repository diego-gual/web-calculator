function calcular(event) {

    let num1 = Number(document.getElementById("num1").value)
    let num2 = Number(document.getElementById("num2").value)
    let operacion = document.getElementById("operacion").value

    event.preventDefault()

    var resultado

    switch(operacion) {
        case "sumar":
            resultado = num1 + num2
            break
        case "restar":
            if (num1 > num2) {
                resultado = num1 - num2
            } else {
                resultado = num2 - num1
            }
            break
        case "dividir":
            resultado = num1 / num2
            break
        case "multiplicar":
            resultado = num1*num2
            break
    }
    
    document.getElementById("resultado").textContent = resultado;


}

