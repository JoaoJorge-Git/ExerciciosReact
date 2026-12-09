const DetalhesPais = ({ pais }) => {
    return (
        <div>
            <h2>{pais.name.common}</h2>
            <p>Capital: {pais.capital.join(', ')}</p>
            <p>Área: {pais.area}</p>
            <h3>Idiomas</h3>
            <ul>
                {Object.values(pais.languages).map(idioma =>
                    <li key={idioma}>{idioma}</li>
                )}
            </ul>
            <img src={pais.flags.png} alt={`Bandeira de ${pais.name.common}`} width="150" />
        </div>
    )
}

export default DetalhesPais