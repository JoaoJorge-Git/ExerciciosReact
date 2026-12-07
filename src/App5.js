import { useEffect, useState } from "react";
import ListaFone from "./components/ListaFone";
import FiltroPessoas from "./components/FiltroPessoas";
import Formulario from "./components/Formulario";
import axios from 'axios'


const App5 = () => {   
    const [persons, setPersons] = useState([])
    const [novaPessoa, setNovaPessoa] = useState({ name: '', number: '' })   // os inputs
    const [filtro, setFiltro] = useState('')

    const pessoasFiltradas = persons.filter(person => //Exercício 2.9
        person.name.toLowerCase().includes(filtro.toLowerCase())
    )

    const hook = () => {//Exercício 2.11
        console.log('effect (efeito)')
        axios.get('http://localhost:3001/persons').then((response) => {
            console.log('promise fulfilled (promessa resolvida)')
            setPersons(response.data)
        })
    }

    console.log('render (renderiza)', persons.length, 'persons (pessoas)')
    useEffect(hook, [])

    const handleChange = (event) => {
        const { name, value } = event.target
        setNovaPessoa({ ...novaPessoa, [name]: value })
    }

    const addLista = (event) => {
        event.preventDefault()

        const nome = novaPessoa.name.trim()

        if (!nome) {
            alert('O campo está vazio!')
            return
        }

        if (persons.some(person => person.name.toLowerCase() === nome.toLowerCase())) {
            alert(`${nome} já foi adicionado à lista!`)
            return
        }

        axios
            .post('http://localhost:3001/persons', { ...novaPessoa, name: nome })
            .then(response => {
                setPersons(persons.concat(response.data)) // response.data já vem com o id
                setNovaPessoa({ name: '', number: ''}) // limpa os dois inputs
            })        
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