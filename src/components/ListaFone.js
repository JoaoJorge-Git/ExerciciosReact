
const ListaFone = ({pessoas}) => {

    return (
        <div>
            {pessoas.map(person => <p key={person.id}>{person.name} | {person.number}</p>)}
        </div>
    )
}

export default ListaFone