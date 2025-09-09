// Exercício 1
console.log('>>> [Exercício 1] Índice de Massa Corporal <<<');
let nome = prompt('Informe seu nome:');
let altura = parseFloat(prompt('Altura (em cm):'));
let peso = parseFloat(prompt('Peso (em kg):'));

function calcularIMC(altura, peso) {
    altura = altura / 100;
    return peso / (altura ** 2);
}

function classificaIMC(imc) {
    if (imc < 16) return 'Baixo peso muito grave';
    else if (imc < 17) return 'Baixo peso grave';
    else if (imc < 18.5) return 'Baixo peso';
    else if (imc < 25) return 'Peso dentro da faixa ideal';
    else if (imc < 30) return 'Acima do peso (sobrepeso)';
    else if (imc < 35) return 'Obesidade grau I';
    else if (imc < 40) return 'Obesidade grau II';
    else return 'Obesidade grau III (mórbida)';
}

const imc = calcularIMC(altura, peso).toFixed(2);
const classificacao = classificaIMC(imc);
console.log(`${nome}, seu IMC é ${imc} e a classificação é: ${classificacao}`);


// Exercício 2
console.log('\n>>> [Exercício 2] Faixa Etária <<<');
let idade = parseInt(prompt('Informe sua idade:'));

function faixaEtaria(idade) {
    if (idade < 15) return 'Criança';
    else if (idade < 30) return 'Jovem';
    else if (idade < 60) return 'Adulto';
    else return 'Idoso';
}

console.log(`Com ${idade} anos, você se enquadra como: ${faixaEtaria(idade)}`);


// Exercício 3
console.log('\n>>> [Exercício 3] Cálculo de Média Ponderada <<<');
let nota1 = parseFloat(prompt('Digite a primeira nota:'));
let nota2 = parseFloat(prompt('Digite a segunda nota:'));
let nota3 = parseFloat(prompt('Digite a terceira nota:'));

function mediaPonderada(n1, n2, n3) {
    return ((2 * n1) + (5 * n2) + (3 * n3)) / 10;
}

function classificaMedia(media) {
    if (media < 5) return 'F';
    else if (media < 6) return 'E';
    else if (media < 7) return 'D';
    else if (media < 8) return 'C';
    else if (media < 9) return 'B';
    else return 'A';
}

const media = mediaPonderada(nota1, nota2, nota3).toFixed(2);
console.log(`Sua média final é ${media}, equivalente à nota: ${classificaMedia(media)}`);


// Exercício 4
console.log('\n>>> [Exercício 4] Cálculo de Frete <<<');
let rastreamento = prompt('Deseja adicionar rastreamento? (S/N)').toUpperCase();
let taxa = (rastreamento === 'S') ? 200 : 0;

let regiao = parseInt(prompt('Escolha a região de destino: 1-Sul | 2-Sudeste | 3-Centro-Oeste'));
let distancia = parseFloat(prompt('Informe a distância em km:'));
let nPecas = parseInt(prompt('Quantidade de peças a enviar:'));

function calculaFrete(nPecas, regiao) {
    let valorPorPeca = 0;
    if (regiao === 1) {
        valorPorPeca = (nPecas <= 1000) ? nPecas * 1 : (1000 * 1) + ((nPecas - 1000) * 0.9);
    } else if (regiao === 2) {
        valorPorPeca = (nPecas <= 1000) ? nPecas * 1.2 : (1000 * 1.2) + ((nPecas - 1000) * 0.88);
    } else {
        valorPorPeca = (nPecas <= 1000) ? nPecas * 1.3 : (1000 * 1.3) + ((nPecas - 1000) * 0.87);
    }
    return valorPorPeca;
}

const valorPecas = calculaFrete(nPecas, regiao);
const totalFrete = taxa + valorPecas + distancia;

console.log(`-> Rastreamento: R$ ${taxa}`);
console.log(`-> Custo pelas peças: R$ ${valorPecas.toFixed(2)}`);
console.log(`-> Custo pela distância: R$ ${distancia.toFixed(2)}`);
console.log(`=> Total do frete: R$ ${totalFrete.toFixed(2)}`);


// Exercício 5
console.log('\n>>> [Exercício 5] Cálculo Salarial <<<');
let turno = prompt('Informe o turno (M/V/N):').toUpperCase();
let categoria = prompt('Informe a categoria (G - Gerente / O - Operário):').toUpperCase();
let numHorasTrabalhadas = parseInt(prompt('Horas trabalhadas no mês:'));
let salarioMin = parseFloat(prompt('Salário mínimo vigente:'));

function valorHoraTrabalhada(turno, categoria, salarioMin) {
    if (categoria === 'G') return 0.04 * salarioMin;
    else if (turno === 'N') return 0.02 * salarioMin;
    else return 0.01 * salarioMin;
}

function valorAuxilioAlimentacao(salario) {
    if (salario <= 800) return salario * 0.25;
    else if (salario <= 1200) return salario * 0.20;
    else return salario * 0.15;
}

const valorHora = valorHoraTrabalhada(turno, categoria, salarioMin);
const salarioInicial = valorHora * numHorasTrabalhadas;
const auxilio = valorAuxilioAlimentacao(salarioInicial);
const totalFinal = salarioInicial + auxilio;

console.log(`Horas no mês: ${numHorasTrabalhadas}`);
console.log(`Valor por hora: R$ ${valorHora.toFixed(2)}`);
console.log(`Salário bruto: R$ ${salarioInicial.toFixed(2)}`);
console.log(`Auxílio alimentação: R$ ${auxilio.toFixed(2)}`);
console.log(`Total a receber: R$ ${totalFinal.toFixed(2)}`);


// Exercício 6
console.log('\n>>> [Exercício 6] Operações Aritméticas <<<');
let n1 = parseFloat(prompt('Informe o primeiro número:'));
let n2 = parseFloat(prompt('Informe o segundo número:'));
let op = prompt('Deseja somar ou subtrair? (soma/subtrai)').toLowerCase();

function somaOuSubtrai(n1, n2, operacao) {
    return operacao === 'soma' ? n1 + n2 : n1 - n2;
}

const resultado = somaOuSubtrai(n1, n2, op);
console.log(`Resultado da operação escolhida: ${resultado}`);


// Exercício 7
console.log('\n>>> [Exercício 7] Conversão de Data <<<');
let data = prompt('Digite uma data no formato dd/mm/aaaa:');
let [dia, mes, ano] = data.split('/').map(x => parseInt(x));

function determinaMes(mes) {
    const meses = [
        'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
        'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
    ];
    return meses[mes - 1] || 'Mês inválido';
}

console.log(`Data formatada: ${dia} de ${determinaMes(mes)} de ${ano}`);
