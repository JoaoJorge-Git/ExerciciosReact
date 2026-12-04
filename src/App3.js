import { useState } from "react";

const App3 = () => {//Exercício 1.12
    const anecdotes = [
        'Se fazer algo dói, faça isso com mais frequência.',
        'Contratar mão de obra para um projeto de software que ja está atrasado, faz com que se atrase mais ainda',
        'Os primeiros 90% do código correspondem aos primeiros 10% do tempo de desenvolvimento... Os outros 10% do código correspondem aos outros 90% do tempo de desenvolvimento.',
        'Qualquer tolo escreve código que um computador consegue entender. Bons programadores escrevem código que humanso conseguem entender. ',
        'Otimização prematura é a raiz de todo o mal',
        'Antes de mais nada, depurar é duas vezes maid difícil do que escrever o Código',
        'Portanto, se você escrever o código da forma mais inteligente possível, você, por definição, não é inteligente o suficiente. para depurá-lo',
        'Programar sem o uso exntremamente intenso do console.log é o mesmo que um médico se recusar a usar raio-x ou testes sainguíneos ao dagnosticar pacientes.',
        'A única maneira de ir rápido é ir bem'
    ]

    const [selected, setSelected] = useState(0)
    const [votos, setVotos] = useState(Array(anecdotes.length).fill(0))        

    const handleProxima = () => {//Exercício 1.12
        const aleatorio = Math.floor(Math.random() * anecdotes.length)
        setSelected(aleatorio)
    }

    const handleVotos = () => {//Exercício 1.13
        const copiaVotos = [...votos]
        copiaVotos[selected] += 1
        setVotos(copiaVotos)
    }

    const maiorVoto = Math.max(...votos)
    const anedotaMaisVotada = votos.indexOf(maiorVoto)

    return (
        <div>
            <Header texto='Anedota do dia!'/>
            <p style={{ minHeight: '5em' }}>{anecdotes[selected]}</p>            
            <p>Essa anedota tem {votos[selected]} {votos[selected] === 1 ? 'voto' : 'votos'}</p>
            <Botao handleClique={handleVotos} texto='Votar'/>
            <Botao handleClique={handleProxima} texto='Próxima anedota'/>
            <Header texto='Anedota com mais votos'/>
            <p>{anecdotes[anedotaMaisVotada]}</p>
            <p>Tem {maiorVoto} votos</p>
        </div>
    )
}

const Botao = (props) => (
    <button onClick={props.handleClique}>{props.texto}</button>
)

const Header = (props) => {
    return (
        <div>
            <h1>{props.texto}</h1>
        </div>
    )
} 

export default App3