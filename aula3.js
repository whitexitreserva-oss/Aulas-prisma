

let nome = "João";
console.log(`Olá, ${nome}!`);

let a = 10;
let b = 5;

console.log("Soma:", a + b);
console.log("Subtração:", a - b);
console.log("Multiplicação:", a * b);
console.log("Divisão:", a / b);

let celsius = 25;
let fahrenheit = (celsius * 9 / 5) + 32;
console.log(`${celsius}°C = ${fahrenheit}°F`);




let numero1 = Number(prompt("Digite um número:"));

if (numero1 > 0) {
    console.log("Positivo");
} else if (numero1 < 0) {
    console.log("Negativo");
} else {
    console.log("Zero");
}

if (numero1 % 2 === 0) {
    console.log("Par");
} else {
    console.log("Ímpar");
}

let idade = Number(prompt("Digite sua idade:"));

if (idade >= 16) {
    console.log("Pode votar");
} else {
    console.log("Não pode votar");
}




console.log("Números de 1 a 100:");

for (let i = 1; i <= 100; i++) {
    console.log(i);
}

console.log("Tabuada do 7:");

for (let i = 1; i <= 10; i++) {
    console.log(`7 x ${i} = ${7 * i}`);
}

let numero2 = Number(prompt("Digite um número para somar de 1 até ele:"));
let soma = 0;

for (let i = 1; i <= numero2; i++) {
    soma += i;
}

console.log("Soma =", soma);




let frutas = ["Maçã", "Banana", "Laranja", "Uva", "Pera"];

console.log("Lista de frutas:");

for (let fruta of frutas) {
    console.log(fruta);
}

let numeros = [];
let somaNumeros = 0;

for (let i = 0; i < 5; i++) {
    let valor = Number(prompt(`Digite o ${i + 1}º número:`));
    numeros.push(valor);
    somaNumeros += valor;
}

console.log("Soma dos números:", somaNumeros);

let maior = numeros[0];

for (let numero of numeros) {
    if (numero > maior) {
        maior = numero;
    }
}

console.log("Maior número:", maior);




function somar(x, y) {
    return x + y;
}

console.log("Função soma:", somar(10, 20));

function saudacao(nome) {
    return `Olá, ${nome}!`;
}

console.log(saudacao("Maria"));

function ehPrimo(numero) {
    if (numero < 2) {
        return false;
    }

    for (let i = 2; i < numero; i++) {
        if (numero % i === 0) {
            return false;
        }
    }

    return true;
}

console.log("7 é primo?", ehPrimo(7));
console.log("10 é primo?", ehPrimo(10));




let pessoa = {
    nome: "Carlos",
    idade: 30,
    profissao: "Programador"
};

console.log("Pessoa:");
console.log(pessoa);

let produtos = [
    { nome: "Notebook", preco: 3500 },
    { nome: "Mouse", preco: 100 },
    { nome: "Monitor", preco: 1200 }
];

let maisCaro = produtos[0];

for (let produto of produtos) {
    if (produto.preco > maisCaro.preco) {
        maisCaro = produto;
    }
}

console.log("Produto mais caro:");
console.log(maisCaro);

let carrinho = [
    { produto: "Camiseta", preco: 50, quantidade: 2 },
    { produto: "Calça", preco: 120, quantidade: 1 },
    { produto: "Tênis", preco: 200, quantidade: 1 }
];

let totalCompra = 0;

for (let item of carrinho) {
    totalCompra += item.preco * item.quantidade;
}

console.log("Total da compra: R$", totalCompra);





let numeroSorteado = Math.floor(Math.random() * 10) + 1;
let palpite = Number(prompt("Adivinhe um número entre 1 e 10:"));

if (palpite === numeroSorteado) {
    console.log("Parabéns! Você acertou!");
} else {
    console.log(`Errou! O número era ${numeroSorteado}`);
}


let texto = prompt("Digite uma palavra:");
let invertida = texto.split("").reverse().join("");

console.log("Texto invertido:", invertida);


let frase = prompt("Digite uma frase:");
let contadorVogais = 0;

for (let letra of frase.toLowerCase()) {
    if ("aeiou".includes(letra)) {
        contadorVogais++;
    }
}

console.log("Quantidade de vogais:", contadorVogais);