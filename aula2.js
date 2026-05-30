

let idade = 20;

if (idade >= 18) {
    console.log("Entrada permitida");
} else {
    console.log("Entrada negada: você precisa ter pelo menos 18 anos");
}



let nota1 = 8;
let nota2 = 6;
let nota3 = 7;

let media = (nota1 + nota2 + nota3) / 3;

console.log("Média:", media);

if (media >= 7) {
    console.log("Aprovado");
} else if (media >= 5) {
    console.log("Recuperação");
} else {
    console.log("Reprovado");
}



let numero = 9;

if (numero % 2 === 0) {
    console.log("O número é par");
} else {
    console.log("O número é ímpar");
}




let multiplicador = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${multiplicador} x ${i} = ${multiplicador * i}`);
}




let contador = 10;

while (contador >= 0) {
    console.log(contador);
    contador--;
}

console.log("Decolar! 🚀");



let usuarioCadastrado = "admin";
let senhaCadastrada = "1234";

let tentativaUsuario = "admin";
let tentativaSenha = "1234";

if (
    tentativaUsuario === usuarioCadastrado &&
    tentativaSenha === senhaCadastrada
) {
    console.log("Login efetuado com sucesso");
} else {
    console.log("Usuário ou senha incorretos");
}




let soma = 0;

for (let i = 1; i <= 100; i++) {
    soma += i;
}

console.log("Soma total:", soma);




let valorEmReal = 100;
let cotacaoDolar = 5.00;

let valorDolar = valorEmReal / cotacaoDolar;

console.log("Valor em dólar: $" + valorDolar);




let temperatura = 22;

if (temperatura > 30) {
    console.log("Está muito quente!");
} else if (temperatura >= 15) {
    console.log("Clima agradável");
} else {
    console.log("Está frio!");
}



for (let i = 1; i <= 20; i++) {

    if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }

}




let num1 = 10;
let num2 = 20;

if (num1 > num2) {
    console.log("O primeiro é maior");
} else if (num2 > num1) {
    console.log("O segundo é maior");
} else {
    console.log("Os números são iguais");
}




let peso = 70;
let altura = 1.75;

let imc = peso / (altura * altura);

console.log("IMC:", imc.toFixed(2));

if (imc < 18.5) {
    console.log("Abaixo do peso");
} else if (imc <= 24.9) {
    console.log("Peso normal");
} else {
    console.log("Acima do peso");
}




let ano = 2024;

if ((ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0)) {
    console.log("Ano bissexto");
} else {
    console.log("Não é ano bissexto");
}




let senhaCorreta = "1234";
let tentativa = "1111";

while (tentativa !== senhaCorreta) {
    console.log("Senha incorreta, tente novamente");

  
    tentativa = "1234";
}

console.log("Acesso Permitido");




for (let i = 1; i <= 5; i++) {

    console.log(`\nTabuada do ${i}`);

    for (let j = 1; j <= 10; j++) {
        console.log(`${i} x ${j} = ${i * j}`);
    }

}




let somaSequencia = 0;
let quantidade = 50;

for (let i = 1; i <= quantidade; i++) {
    somaSequencia += i;
}

let mediaSequencia = somaSequencia / quantidade;

console.log("Soma:", somaSequencia);
console.log("Média:", mediaSequencia);




let ladoA = 5;
let ladoB = 5;
let ladoC = 5;

if (ladoA === ladoB && ladoB === ladoC) {
    console.log("Equilátero");
} else if (
    ladoA === ladoB ||
    ladoA === ladoC ||
    ladoB === ladoC
) {
    console.log("Isósceles");
} else {
    console.log("Escaleno");
}




let valorCompra = 350;
let valorFinal;

if (valorCompra > 500) {
    valorFinal = valorCompra * 0.85;
} else if (valorCompra >= 200) {
    valorFinal = valorCompra * 0.90;
} else {
    valorFinal = valorCompra;
}

console.log("Valor final: R$" + valorFinal.toFixed(2));




let numeroDaSorte = 37;

for (let i = 1; i <= 100; i++) {

    if (i === numeroDaSorte) {
        console.log("Número encontrado!");
        break;
    }

    console.log(i);
}




for (let i = 1; i <= 30; i++) {

    if (i % 2 !== 0) {
        console.log(i);
    }

}