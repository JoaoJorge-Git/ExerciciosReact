const Header = ({ name }) => {
    return <h2>{name}</h2>
}

const Part = ({ part }) => {
    return (
        <p>
            {part.name} {part.exercises}
        </p>
    )
}

const Content = ({ parts }) => {
    return (
        <div>
            {parts.map(part =>
                <Part key={part.id} part={part} />
            )}
        </div>
    )
}

const Total = ({ parts }) => {//Exercício 2.2 e 2.3
    const soma = parts.reduce((acumulado, part) => acumulado + part.exercises, 0)
    return (
        <div>
            <p><strong>Total de {soma} exercicios </strong></p>
        </div>
    )
}

const Course = ({ course }) => {//Exercicio 2.1
    return (
        <div>
            <Header name={course.name} />
            <Content parts={course.parts} />
            <Total parts = {course.parts} /> 
        </div>
    )
}

export default Course
