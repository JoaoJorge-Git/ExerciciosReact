//Exercícios 1.6 a 1.14 - Parte 1 - d
import { useState } from "react"

const Header = (props) => {
    return (
        <div>
            <h1>{props.texto}</h1>
        </div>
    )
}

const EstatisticasFeedback = ({contBom, contNeutro, contRuim, contTotal}) => {//Exercício 1.6
    //Exercicios 1.8
    if (contTotal === 0) {
        return <p>Nenhum feedback recebido</p>
    }

    const mediaAvali = (contBom - contRuim) / contTotal //Exercícios 1.10
    const porcentBom = (contBom * 100) / contTotal //Exercícios 1.10

    return (
        <table>
            <tbody>
                <LinhaEstattistica texto='Bom' valor={contBom} />
                <LinhaEstattistica texto='Neutro' valor={contNeutro} />
                <LinhaEstattistica texto='Ruim' valor={contRuim} />
                <LinhaEstattistica texto='Total' valor={contTotal} />
                <LinhaEstattistica texto='Pontuação média' valor={mediaAvali} />
                <LinhaEstattistica texto='Porcentagem feedback positivo' valor={porcentBom + ' %'} />
            </tbody>
        </table>
    )
}

const LinhaEstattistica = (props) => (//Exercício 1.10

    <tr>
        <td>{props.texto}</td> 
        <td>{props.valor}</td>
    </tr>
)

/*const Media = (props) => {//Exercício 1.7
    const mediaAvali = (props.contBom - props.contRuim)/props.contTotal
    const porcentBom = (props.contBom * 100)/props.contTotal

    return (
        <tr>
            <LinhaEstattistica texto='Pontuação média' valor={mediaAvali}/>
            <LinhaEstattistica texto='Porcentagem feedback positivo' valor={porcentBom + ' %'} />
        </tr>
    )

}*/

const Botao = (props) => (
    <button onClick={props.handleClique}> {props.texto}</button>
)

const App = () => {
    const [valorBom, setBom] = useState(0)//Exercício 1.6
    const [valorNeutro, setNeutro] = useState(0)//Exercício 1.6
    const [valorRuim, setRuim] = useState(0)//Exercício 1.6    
    const valorTotal = valorBom + valorNeutro + valorRuim//Exercicio 1.7
    
    const handleBom = () => {//Exercício 1.6
        const novoBom = valorBom + 1
        setBom(novoBom)
        console.log('Novo valor bom: ', novoBom)
    }
    
    const handleNeutro = () => {//Exercício 1.6
        const novoNeutro = valorNeutro + 1
        setNeutro(novoNeutro)
        console.log('Novo valor neutro: ', novoNeutro)
    }

    const handleRuim = () => {//Exercício 1.6
        const novoRuim = valorRuim + 1
        setRuim(novoRuim)
        console.log('Novo valor ruim: ', novoRuim)
    }

    return (
        <div> 
            <Header texto="Dê seu feedback"/>
            <Botao handleClique={handleBom} texto='Bom'/>
            <Botao handleClique={handleNeutro} texto='Neutro'/>
            <Botao handleClique={handleRuim} texto='Ruim'/>
            <Header texto="Estatísticas Feedback"/>
            <EstatisticasFeedback 
                contBom={valorBom} 
                contNeutro={valorNeutro} 
                contRuim={valorRuim}
                contTotal={valorTotal}
            />
        </div>
    )
}

export default App;