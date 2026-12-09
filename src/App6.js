import { useEffect, useState } from "react";
import ListaPaises from "./components/ListaPaises";
import DetalhesPais from "./components/DetalhesPais";
import FiltroPaises from "./components/FiltroPaises";
import countriesService from "./services/countries";

const App6 = () => {//Exercício 2.18 e 2.19
    const [paises, setPaises] = useState([])
    const [filtro, setFiltro] = useState('')

    useEffect(() => {
        countriesService
        .getAll()
        .then( initialPais => {
            setPaises(initialPais)
        })
    }, [])

    const paisesFiltrados = paises.filter(pais => 
        pais.name.common.toLowerCase().includes(filtro.toLowerCase())
    )

    const mostrarResultado = () => {
    
        if (paisesFiltrados.length > 10) {
            return (
                <p>Muitas correspondências! Tente outro filtro</p>
            )
        } else if (paisesFiltrados.length === 1) {
            return (
                <DetalhesPais pais={paisesFiltrados[0]}/>
            )
        } else if(paisesFiltrados.length >= 2 && paisesFiltrados.length <= 10) {
            return (
                <ListaPaises paises={paisesFiltrados} mostrarPais = {nome => setFiltro(nome)}/>
            )
        } else {
            return (
                <p>Nenhum pais encontrado!</p>
            )
        }
    }

    return (
        <div>
            <FiltroPaises valor={filtro} onChange={(e) => setFiltro(e.target.value)}/>
            {mostrarResultado()}
        </div>
    )
}

export default App6
