import { useState } from "react";
import ListaFone from "./components/ListaFone";
import FiltroPessoas from "./components/FiltroPessoas";
import Formulario from "./components/Formulario";


const App5 = () => {
    //const [persons, setPersons] = useState([])  
    const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456' },
    { name: 'Ada Lovelace', number: '39-44-5323523' },
    { name: 'Dan Abramov', number: '12-43-234345' },
    { name: 'Mary Poppendieck', number: '39-23-6423122' }
])
    const [novaPessoa, setNovaPessoa] = useState({ name: '', number: '' })   // os inputs
    const [filtro, setFiltro] = useState('')

    const pessoasFiltradas = persons.filter(person => //Exercício 2.9
        person.name.toLowerCase().includes(filtro.toLowerCase())
    )

    const handleChange = (event) => {
        const { name, value } = event.target
        setNovaPessoa({ ...novaPessoa, [name]: value })
    }

    const addLista = (event) => {
        event.preventDefault()

        if (persons.some(person => person.name.toLowerCase() === novaPessoa.name.toLowerCase())) {
            alert(`${novaPessoa.name} ja foi adicionado à lista!`)
            return
        }

        setPersons(persons.concat(novaPessoa))
        setNovaPessoa({ name: '', number: '' })   // limpa os dois inputs
    }

    return (
        <div>
            <h2>Pesquisar</h2>
            <FiltroPessoas valor={filtro} onChange={(e) => setFiltro(e.target.value)}/>
            <h2>Lista telefônica</h2>
            <Formulario novaPessoa={novaPessoa} handleChange={handleChange} onSubmit={addLista}/>
            <h2>Números</h2>
            <ListaFone pessoas={pessoasFiltradas}/>
        </div>
    )
}

export default App5