
const x = 1
let y = 5

console.log(x, y) // 1 5 são impressos
y += 10
console.log(x, y) // 1 15 são impressos
y = 'algum texto'
console.log(x,y)    // 1 algum texto são impressos
//x = 4               // causará um erro pois x é uma const (constante) que deve sempre manter o mesmo valor

//Array
console.log('demonstação arrays ---------------------------')

const t =[1, -1, 3] //Define o as valores do array
//Um array pode ser const pois a variável sempre aponta pro mesmo objeto, mas o conteudo dentro dele pode ser variável. No caso o array é o objeto mas os valores dentro dele são o conteudo (variavel)

console.log('mostrando tamanho do array:')
console.log(t.length) //3 é impresso pois é a quantidade de itens dentro do array (tamanho)

console.log('Adicionando o valor 5 para no array')
t.push(5) //adiciona um novo item no array

console.log('mostrando tamanho novo do array:')
console.log(t.length) //4 é impresso  pois o array recebeu um novo item

console.log('mostrando a posição 1 do array:')
console.log(t[1]) // -1 é impresso pois é o valor presente na posição 1 do array

console.log('mostrando todos os valores dentro do array:')
t.forEach(value => { //Chama a função para cada item dentro do array
    console.log(value)
});

//concat
console.log('Demonstração de concat ---------------------------')
const z = [1, -1, 3]

const z2 = z.concat(5) //Criando um array novo que inclui os conteudos do antigo array e o novo item

console.log(z)  //[1, -1, 3] é impresso
console.log(z2) //[1, -1, 3, 5] é impresso

//map
console.log('Demonstração de map ---------------------------')

const p = [1, 2, 3]

const m1 = p.map(valor => valor * 2) //Recebe o valor e multiplica por 2
console.log(m1) //[2, 4, 6] é impresso

const m2 = p.map(valor => '<li>' + valor + '</li>') //Transforma o array p que continha somente valores inteiros em um array com strings de HTML
console.log(m2)

//Desestruturação
console.log('Demonstração de desestruturação ---------------------------')

const e = [1, 2, 3, 4, 5]

const [primeiro, segundo, ...resto] = e

console.log(primeiro, segundo) // 1 2 é impresso
console.log(resto) //[3, 4, 5] é impresso


//Objetos
console.log('Demonstração de objetos ---------------------------')

const objeto1 = {
    nome: 'Arto Hellas',
    idade: 35,
    educacao: 'PhD'
}

const objeto2 = {
    nome: 'Desenvolvimento de aplicações web Full Stack',
    nivel: 'Estudos intermediários',
    tamanho: 5,
}

const objeto3 = {
    nome: {
        primeiro: 'Dan',
        ultimo: 'Abramov',
    },
    notas: [2, 3, 5, 3],
    departamento: 'Universidade Stanford'
}

console.log(objeto1.nome) //Arto Hellas é impresso
const nomePropriedade = 'idade'
console.log(objeto1[nomePropriedade]) //35 é impresso
console.log(objeto2)
console.log (objeto3.nome.ultimo)


objeto1.endereco = 'Helsinque' //Adicionando uma propriedade ao objeto em tempo de execução
objeto1[`numero secreto`] = 12341 //Adicionando uma propriedade ao objeto em tempo de execução

//Funções
console.log('Demonstrando funções ---------------------------')
const soma = (p1, p2) => {//Definindo a função, p1 e p2 são os parâmetros a serem passados
    console.log('Primeiro valor: ' + p1)
    console.log('Segundo valor: ' + p2)
    return p1 + p2
}

const resultado = soma(1, 5)//Chamando a função e passando os parâmetros
console.log ('Soma: ' + resultado)

const quadrado = p => { //Como tem apenas um parâmetro, não é necessário os parênteses
    console.log('Valor: ' + p)
    return p * p
}

console.log('Valor ao quadrado: ' + quadrado(5))
//Caso fosse removido a impressão do console, é possível encurtar ainda mais a definição da função, como no exemplo abaixo
//const quadrado = p => p * p 

const t3 = [1, 2, 3]
const tAoQuadrado = t3.map(p => p * p) //tAoQuadrado agora é [1, 4, 9]

console.log('Array: ' + t3)
console.log('Array ao quadrado: ' + tAoQuadrado)

function produto(a, b) {
    return a * b
}

const resultadoProd = produto(2, 6)

console.log ('Resultado do produto de 2 e 6 é: ' + resultadoProd)

const media = function(a, b) {
    return (a + b)/2
}

const resultadoMed = media (2, 5)
console.log('O resultado da média de 2 e 5 é: ' + resultadoMed)