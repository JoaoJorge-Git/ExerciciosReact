const Formulario = ({novaPessoa, handleChange, onSubmit}) => {

    return (
        <form onSubmit={onSubmit}>
            <div>Nome: <input name="name" value={novaPessoa.name} onChange={handleChange} /></div>
            <div>Número: <input name="number" value={novaPessoa.number} onChange={handleChange} /></div>
            <div>
                <Botao>Adicionar</Botao>
            </div>
         </form>
    )
}

const Botao = (props) => (
    <button type="submit">{props.children}</button>
)

export default Formulario