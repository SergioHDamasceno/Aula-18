// let nome = prompt("Digite seu nome")
// let idade = prompt("Digite sua idade")
// if(idade >= 18) {
//     document.write("Olá " + nome +", você é maior")
// } else {
//     document.write("Olá " + nome +", Você é menor")
// }

// Versão 1

// let nome = prompt("digite o nome do aluno")
// let n1 = prompt("digite a nota 1")
// let n2 = prompt("digite a nota 2")
// let n3 = prompt("Digite a Nota 3")
// let n4 = prompt("digite a nita 4")

// n1 = Number(n1)
// n2 = Number(n3)
// n3 = Number(n3)
// n4 = Number(n4)

// let media = (n1 + n2 + n3 + n4) / 4

// if (media >= 7) {
//     document.write(nome + " Aprovado " + media)
// } else if( media >= 4 && media < 7) {
//     document.write(nome + " em recuperação " + media)
// } else{
//     document.write(nome + " Reprovado " + media)
// }

// Versão 2

// let nome = prompt("Digite o nome do aluno")
// let n1 = Number(prompt("Digite a nota 1"))
// let n2 = Number(prompt("Digite a nota 2"))
// let n3 = Number(prompt("Digite a nota 3"))
// let n4 = Number(prompt("Digite a nota 4"))

// let media = (n1 + n2 + n3 + n4) / 4

// if (media >= 7) {
//     document.write(nome + " Aprovado. <br> Média: " + media)
// } else if (media >= 4 && media < 7) {
//     document.write(nome + " em recuperação. <br> Média: " + media)
// } else {
//     document.write(nome + " Reprovado. <br> Média: " + media)
// }

// Atividade

// let nome = prompt("Digite seu nome:")
// let altura = Number(prompt("Digite a sua Altura em METROS:"))
// let peso = Number(prompt("Digite seu peso em QUILOGRAMAS:"))

// IMC = peso / (altura * altura)

// if (IMC <= 18.5) {
//     document.write(nome + " <br> Abaixo do peso <br> Seu IMC é: "+ IMC)
// } else if (IMC >= 18.5 && IMC <= 24.9) {
//     document.write(nome + " <br> Peso adequado<br> Seu IMC é: " + IMC)
// } else if (IMC >= 25.0 && IMC <= 29.9) {
//     document.write(nome + "<br> Sobre peso <br> Seu IMC é: " + IMC)
// } else if (IMC >= 30.0 && IMC <= 34.9) {
//     document.write(nome +"<br> Obesidade Grau 1 <br> Seu IMC é: " + IMC)
// } else if (IMC >= 35.0 &&  IMC <= 39.9) {
//     document.write(nome + "<br> Obesidade Grau 2 <br> Seu IMC é: " + IMC)
// } else {
//     document.write(nome +"<br> Obesidade Grau 3 <br> Seu IMC é: " + IMC)
// }

let nome = prompt("Digite seu nome:")
let altura = Number(prompt("Digite sua altura em metros:"))
let peso = Number(prompt("Digite seu peso em quilogramas:"))

let IMC = peso / (altura * altura)

let resultado = ""
let cor = ""

if (IMC < 18.5) {
    resultado = "Abaixo do peso"
    cor =  "blue"
} else if (IMC >= 18.5 && IMC <= 24.9) {
    resultado = "Peso adequado"
    cor = "green"
} else if (IMC >= 25.0 && IMC <= 29.9) {
    resultado = "Sobrepeso"
    cor = "yellow"
} else if (IMC >= 30.0 && IMC <= 34.9) {
    resultado = "Obesidade Grau 1"
    cor = "red"
} else if (IMC >= 35.0 && IMC <= 39.9) {
    resultado = "Obesidade Grau 2"
    cor = "darkred"
} else {
    resultado = "Obesidade Grau 3"
    cor = "dark"
}

document.write(`
    <div style="
        font-family: Arial;
        width: 320px;
        margin: 50px auto;
        padding: 20px;
        border-radius: 10px;
        border: 2px solid #333;
        text-align: center;
        background-color: #f4f4f4;
    ">
        <h2>Resultado do IMC</h2>

        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>IMC:</strong> ${IMC.toFixed(2)}</p>

        <p style="
            font-size: 20px;
            font-weight: bold;
            color: ${cor};
        ">
            ${resultado}
        </p>
    </div>
`)