
function soma(event) {
    
    event.preventDefault()
    const valorA = document.querySelector("#valorA").valueAsNumber
    const valorB = document.querySelector("#valorB").valueAsNumber

    const total = valorA + valorB

    const pResultado = document.querySelector("#pResultado")
    pResultado.textContent = `Resultado: ${total}`
}