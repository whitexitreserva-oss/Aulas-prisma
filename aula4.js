// 1. Verificador de Idade
let idade = 20;

if (idade >= 18) {
    console.log("Entrada permitida");
} else {
    console.log("Entrada negada: você precisa ter pelo menos 18 anos");
}

// 2. Calculadora de Média
let nota1 = 8;
let nota2 = 6;
let nota3 = 7;

let media = (nota1 + nota2 + nota3) / 3;

if (media >= 7) {
    console.log("Aprovado");
} else if (media >= 5) {
    console.log("Recuperação");
} else {
    console.log("Reprovado");
}

// 3. Par ou Ímpar
let numero = 7;

if (numero % 2 === 0) {
    console.log("Par");
} else {
    console.log("Ímpar");
}

// 4. Tabuada Dinâmica
let multiplicador = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${multiplicador} x ${i} = ${multiplicador * i}`);
}

// 5. Contagem Regressiva
let contagem = 10;

while (contagem >= 0) {
    console.log(contagem);
    contagem--;
}

console.log("Decolar! 🚀");

// 6. Sistema de Login Simples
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

// 7. Somatório de Números
let soma = 0;

for (let i = 1; i <= 100; i++) {
    soma += i;
}

console.log("Soma de 1 a 100:", soma);

// 8. Conversor de Moedas
let valorEmReal = 100;
let cotacaoDolar = 5;

let valorEmDolar = valorEmReal / cotacaoDolar;

console.log(`R$${valorEmReal} = US$${valorEmDolar}`);

// 9. Classificador de Clima
let temperatura = 25;

if (temperatura > 30) {
    console.log("Está muito quente!");
} else if (temperatura >= 15) {
    console.log("Clima agradável");
} else {
    console.log("Está frio!");
}

// 10. FizzBuzz
for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}

// 11. Comparador de Números
let num1 = 15;
let num2 = 20;

if (num1 > num2) {
    console.log("O primeiro é maior");
} else if (num2 > num1) {
    console.log("O segundo é maior");
} else {
    console.log("Os números são iguais");
}

// 12. Calculadora de IMC
let peso = 70;
let altura = 1.75;

let imc = peso / (altura * altura);

if (imc < 18.5) {
    console.log("Abaixo do peso");
} else if (imc <= 24.9) {
    console.log("Peso normal");
} else {
    console.log("Acima do peso");
}

// 13. Verificador de Ano Bissexto
let ano = 2024;

if ((ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0) {
    console.log("Ano bissexto");
} else {
    console.log("Ano não bissexto");
}

// 14. Senha de Acesso
let senhaCorreta = "1234";
let tentativa = "0000";

while (tentativa !== senhaCorreta) {
    console.log("Senha Incorreta, tente novamente");
    tentativa = "1234"; // Simulação de nova tentativa
}

console.log("Acesso Permitido");

// 15. Tabuada Completa
for (let i = 1; i <= 5; i++) {
    console.log(`\nTabuada do ${i}`);

    for (let j = 1; j <= 10; j++) {
        console.log(`${i} x ${j} = ${i * j}`);
    }
}

// 16. Média de uma Sequência
let somaNumeros = 0;

for (let i = 1; i <= 50; i++) {
    somaNumeros += i;
}

let mediaNumeros = somaNumeros / 50;

console.log("Média:", mediaNumeros);

// 17. Classificador de Triângulos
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

// 18. Desconto Progressivo
let valorCompra = 350;
let valorFinal;

if (valorCompra > 500) {
    valorFinal = valorCompra * 0.85;
} else if (valorCompra >= 200) {
    valorFinal = valorCompra * 0.90;
} else {
    valorFinal = valorCompra;
}

console.log("Valor final: R$", valorFinal);

// 19. Parada Estratégica
let numeroDaSorte = 37;

for (let i = 1; i <= 100; i++) {
    if (i === numeroDaSorte) {
        console.log("Número encontrado!");
        break;
    }
}

// 20. Contador de Ímpares
for (let i = 1; i <= 30; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}