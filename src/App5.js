import { useEffect, useState } from "react";
import ListaFone from "./components/ListaFone";
import FiltroPessoas from "./components/FiltroPessoas";
import Formulario from "./components/Formulario";
import personService from './services/persons'
import Notification from "./components/Notificacao";

const App5 = () => {
    const [persons, setPersons] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [novaPessoa, setNovaPessoa] = useState({ name: '', number: '' })   // os inputs
    const [filtro, setFiltro] = useState('')
    const [mensagem, setMensagem] = useState(null)
    const [tipoMensagem, setTipoMensagem] = useState('sucesso')

    const notificar = (texto, tipo) => {
        setTipoMensagem(tipo)
        setMensagem(texto)
        setTimeout(() => {
            setMensagem(null)
        }, 3000)
    }

    const pessoasFiltradas = persons.filter(person => //Exercício 2.9
        person.name.toLowerCase().includes(filtro.toLowerCase())
    )

    const removerPessoa = (id) => {
        const pessoa = persons.find(p => p.id === id)

        if (window.confirm(`Deletar ${pessoa.name}?`)) {
            personService
                .remove(id)
                .then(() => {
                    setPersons(persons.filter(p => p.id !== id))
                })
                .catch(error => { notificar('Não foi possível remover a pessoa', 'error') })
        }
    }

    useEffect(() => {
        personService
            .getAll()
            .then(initialPersons => {
                setPersons(initialPersons)
                setCarregando(false)
            })
            .catch(error => {
                setCarregando(false)
                notificar('Não foi possível carregar a lista', 'error')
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
            notificar('O campo está vazio', 'error')
            return
        }

        const existente = persons.find(p => p.name.toLowerCase() === nome.toLowerCase())

        if (existente && novaPessoa.number.trim()) {

            if (window.confirm(`${existente.name} já existe na lista telefônica, deseja substituir o número antigo pelo novo?`)) {
                const pessoaAlterada = { ...existente, number: novaPessoa.number }

                personService
                    .update(existente.id, pessoaAlterada)
                    .then(returnedPerson => {
                        setPersons(persons.map(p => p.id !== existente.id ? p : returnedPerson))
                        setNovaPessoa({ name: '', number: '' })
                        notificar(`${returnedPerson.name} atualizado`, 'sucesso')
                    })
                    .catch(error => {
                        if (error.response && error.response.status === 404) {
                            notificar(`${existente.name} já foi removido(a) do servidor`, 'error')
                            setPersons(persons.filter(p => p.id !== existente.id))
                        } else if (error.response) {
                            notificar(error.response.data.error, 'error')
                        } else {
                            notificar('Não foi possível conectar ao servidor', 'error')
                        }
                    })
            }
            return
        }

        if (existente) {
            notificar(`${nome} já foi adicionado à lista!`, 'error')
            return
        }

        personService
            .create({ ...novaPessoa, name: nome })
            .then(returnedPerson => {
                setPersons(persons.concat(returnedPerson))
                setNovaPessoa({ name: '', number: '' })
                notificar(`${returnedPerson.name} adicionado(a)`, 'sucesso')
            })
            .catch(error => {
                notificar(error.response ? error.response.data.error : 'Não foi possível conectar ao servidor', 'error')
            })
    }

    const mostrarLista = () => {
        if (carregando) {
            return <p>Carregando...</p>
        }

        if (persons.length === 0) {
            return <p>Nenhuma pessoa cadastrada.</p>
        }

        if (pessoasFiltradas.length === 0) {
            return <p>Nenhuma pessoa encontrada para "{filtro}".</p>
        }

        return <ListaFone pessoas={pessoasFiltradas} removerPessoa={removerPessoa} />
    }

    return (
        <div>
            <Notification message={mensagem} tipo={tipoMensagem} />
            <h2>Pesquisar</h2>
            <FiltroPessoas valor={filtro} onChange={(e) => setFiltro(e.target.value)} />
            <h2>Lista telefônica</h2>
            <Formulario novaPessoa={novaPessoa} handleChange={handleChange} onSubmit={addLista} />
            <h2>Números</h2>
            {mostrarLista()}
        </div>
    )
}

export default App5