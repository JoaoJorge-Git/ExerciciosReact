const ListaPaises = ({paises, mostrarPais}) => {

    return (
        <div>
            {paises.map(pais => 
                <p key={pais.cca3}>
                    {pais.name.common}
                    <button onClick={() => mostrarPais(pais.name.common)}>Detalhes</button>  
                </p>                
            )}
        </div>
    )
}

export default ListaPaises