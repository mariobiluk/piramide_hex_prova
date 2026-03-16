import PiramideHexagonal from './models/PiramideHexagonal.js'

let res = document.getElementById('res')
let btnCalcular = document.getElementById('btnCalcular')

btnCalcular.addEventListener('click', (e) => {
    e.preventDefault()

    let aresta = Number(document.getElementById('aresta').value)
    let altura = Number(document.getElementById('altura').value)

    let piramideHex = new PiramideHexagonal(aresta, altura)

    let areaBase = piramideHex.calcularAreaBase();
    let areaLateral = piramideHex.calcularAreaLateral();
    let volume = piramideHex.calcularVolume();

    res.innerHTML = ''
    res.innerHTML += `
    <p>O valor da área da base é ${areaBase.toFixed(3)}m²<p>
    <p>A área lateral da pirâmide hexagonal é: ${areaLateral.toFixed(3)}m²<p>
    <p>O volume da pirâmide hexagonal é: ${volume.toFixed(3)}m³<p>
    `

    console.log(`A área da base da pirâmide hexagonal é: ${areaBase.toFixed(3)}`);
    console.log(`A área lateral da pirâmide hexagonal é: ${areaLateral.toFixed(3)}`)
    console.log(`O volume da pirâmide hexagonal é: ${volume.toFixed(3)}`);
})


