import { useEffect, useState } from "react";
import ListaFone from "./components/ListaFone";
import FiltroPessoas from "./components/FiltroPessoas";
import Formulario from "./components/Formulario";
import personService from './services/persons'
import Notification from "./components/Notificacao";

const App5 = () => {   
    const [persons, setPersons] = useState([])
    const [novaPessoa, setNovaPessoa] = useState({ name: '', number: '' })   // os inputs
    const [filtro, setFiltro] = useState('')
    const [mensagem, setMensagem] = useState(null)
    const [tipoMensagem, setTipoMensagem] = useState('sucesso')

    const pessoasFiltradas = persons.filter(person => //Exercício 2.9
        person.name.toLowerCase().includes(filtro.toLowerCase())
    )

    const removerPessoa = (id) => {
        const pessoa = persons.find(p => p.id === id)

        if (window.confirm(`Deletar ${pessoa.name}?`)){
            personService
            .remove(id)
            .then(() => {
                setPersons(persons.filter(p => p.id !== id))
            })
        }
    }
    /*const hook = () => {//Exercício 2.11
        console.log('effect (efeito)')
        axios.get('http://localhost:3001/persons').then((response) => {
            console.log('promise fulfilled (promessa resolvida)')
            setPersons(response.data)
        })
    }*/

    console.log('render (renderiza)', persons.length, 'persons (pessoas)')
    useEffect(() => {
        personService
        .getAll()
        .then( initialPersons => {
            setPersons(initialPersons)
        })
    }, [])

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

        const existente = persons.find(p => p.name.toLowerCase() === nome.toLowerCase())

        if (existente && novaPessoa.number.trim()) {            

            if (window.confirm(`${existente.name} já existe na lista telefônica, deseja substituir o número antigo pelo novo?`)){
                const pessoaAlterada = {...existente, number: novaPessoa.number }
                
                personService
                .update(existente.id, pessoaAlterada)
                .then(returnedPerson => {
                    setPersons(persons.map(p => p.id !== existente.id ? p : returnedPerson))
                    setNovaPessoa({ name: '', number: ''})
                    setTipoMensagem('sucesso')
                    setMensagem(`${returnedPerson.name} atualizado`)
                    setTimeout(() => {
                        setMensagem(null)
                    }, 5000)
                })
                .catch(error => {
                    setTipoMensagem('error')
                    setMensagem('A pessoa já foi removida')
                    setTimeout(() => {
                        setMensagem(null)
                    }, 5000)
                    setPersons(persons.filter(p => p.id !== existente.id))
                })
            }
            return
        }

        if (existente) {
            alert(`${nome} já foi adicionado à lista!`)
            return
        }

        personService
            .create({ ...novaPessoa, name: nome })
            .then(returnedPerson => {
                setPersons(persons.concat(returnedPerson))
                setNovaPessoa({ name: '', number: ''})
                setTipoMensagem('sucesso')
                setMensagem(`${returnedPerson.name} adicionado(a)`)
                setTimeout(() => {
                    setMensagem(null)
                }, 5000)
            })

        /*axios
            .post('http://localhost:3001/persons', { ...novaPessoa, name: nome })
            .then(response => {
                setPersons(persons.concat(response.data)) // response.data já vem com o id
                setNovaPessoa({ name: '', number: ''}) // limpa os dois inputs
            })        */
    }

    return (
        <div>
            <Notification message={mensagem} tipo={tipoMensagem} />
            <h2>Pesquisar</h2>
            <FiltroPessoas valor={filtro} onChange={(e) => setFiltro(e.target.value)}/>
            <h2>Lista telefônica</h2>
            <Formulario novaPessoa={novaPessoa} handleChange={handleChange} onSubmit={addLista}/>
            <h2>Números</h2>
            <ListaFone pessoas={pessoasFiltradas} removerPessoa={removerPessoa}/>
        </div>
    )
}

export default App5