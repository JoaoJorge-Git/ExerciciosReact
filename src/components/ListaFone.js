
const ListaFone = ({pessoas, removerPessoa}) => {

    return (
        <div>
            {pessoas.map(person => 
                <p key={person.id}>
                    {person.name} | {person.number}
                    <button onClick={() => removerPessoa(person.id)}>deletar</button>
                </p> )}                
        </div>
    )
}

export default ListaFone