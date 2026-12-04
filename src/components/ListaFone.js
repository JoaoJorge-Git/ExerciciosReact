
const ListaFone = ({pessoas}) => {

    return (
        <div>
            {pessoas.map(person => <p key={person.name}>{person.name} | {person.number}</p>)}                
        </div>
    )
}

export default ListaFone