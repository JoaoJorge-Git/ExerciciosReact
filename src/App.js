const Header = (props) =>{
  console.log(props)
    return (
      <div>
        <h1>{props.course}</h1>
      </div>
    )
} 

const Content = (props) =>{//Exercício 1.1
  console.log(props)
  return (
    <div>
      <p>
        Parte: {props.parte} || Exercícios: {props.exercicio}
      </p>
    </div>
  )
}

const Total = (props) =>{
  console.log(props)
  return(
    <div>
      <p>
        Numero de total de exercícios: {props.total}
      </p>
    </div>
  )
}

const Part = (props) =>{//Exercício 1.2
  const lista = [
    {parte: 'Fundamentos da biblioteca React', exercicio: 10},
    {parte: 'Usando props para passar dados', exercicio: 7},
    {parte: 'Estado de um componente', exercicio: 14}
  ]

  return(
    <div>      
      <p>Parte: {lista[props.i].parte} || Exercícios: {lista[props.i].exercicio}</p>
    </div>
  )
}

const Content2 = (props) =>{//Exercício 1.2
  return (
    <div>
      <h1>Listagem usando três componentes react</h1>
      <Part i={0}/>
      <Part i={1}/>
      <Part i={2}/>
    </div>
  )
}

const App = () => {//Exercício 1.5
  const course = { 
    name: 'Desenvolvimento de aplicação half stack',
    parts: [
      {
        name: 'Fundamentos da bliblioteca React',
        exercises: 10
      },
      {
        name: 'Usando props para passar dados',
        exercises: 7
      },
      {
        name: 'Estado de um componente',
        exercises: 14
      }
    ]
  }

  return (
    <div>
      <Header course={course.name}/>      
      <Content parte ={course.parts[0].name} exercicio ={course.parts[0].exercises} />
      <Content parte ={course.parts[1].name} exercicio ={course.parts[1].exercises} />
      <Content parte ={course.parts[2].name} exercicio ={course.parts[2].exercises} />      
      <Total total = {course.parts[0].exercises + course.parts[1].exercises + course.parts[2].exercises}/>
      <Content2/>      
    </div>
  )

}

//App versão 4
/*const App = () => {//Exercício 1.4
  const course = 'Desenvolvimento de aplicação half stack'
  const parts = [
    {
      name: 'Fundamentos da bliblioteca React',
      exercises: 10
    },
    {
      name: 'Usando props para passar dados',
      exercises: 7
    },
    {
      name: 'Estado de um componente',
      exercises: 14
    }
  ]

  return (
    <div>
      <Header course={course}/>      
      <Content parts ={parts} />
      <Content parte ={parts[0].name} exercicio ={parts[0].exercises}/>
      <Content parte ={parts[1].name} exercicio ={parts[1].exercises}/>
      <Content parte ={parts[2].name} exercicio ={parts[2].exercises}/>
      <Total total = {parts[0].exercises + parts[1].exercises + parts[2].exercises}/>
      <Content2/>      
    </div>
  )

}*/


//App versão3
/*const App = () => {//Exercício 1.3
  const course = 'Desenvolvimento de aplicação half stack'
  const part1 = {
    name: 'Fundamentos da bliblioteca React',
    exercises: 10
  }
  
  const part2 = {
    name: 'Usando props para passar dados',
     exercises: 7
  }
  const part3 = {
    name: 'Estado de um componente',
    exercises: 14
  }

  return (
    <div>
      <Header course={course}/>      
      <Content parte ={part1.name} exercicio ={part1.exercises}/>
      <Content parte ={part2.name} exercicio ={part2.exercises}/>
      <Content parte ={part3.name} exercicio ={part3.exercises}/>
      <Total total = {part1.exercises + part2.exercises + part3.exercises}/>
      <Content2/>      
    </div>
  )

}*/

//App versão 2
/*const App = () => {
  const course = 'Desenvolvimento de aplicação half stack'
  const part1 = 'Fundamentos da biblioteca React'
  const exercises1 = 10
  const part2 = 'Usando props para passar dados'
  const exercises2 = 7
  const part3 = 'Estado de um componente'
  const exercises3 = 14

  return (
    <div>
      <Header course={course}/>      
      <Content parte ={part1} exercicio={exercises1}/>
      <Content parte ={part2} exercicio={exercises2}/>
      <Content parte ={part3} exercicio={exercises3}/>
      <Total total = {exercises1 + exercises2 + exercises3}/>
      <Content2/>      
    </div>
  )

}*/

//App versão 1
/*const App = () => {
  const course = 'Desenvolvimento de aplicação half stack'
  const part1 = 'Fundamentos da biblioteca React'
  const exercises1 = 10
  const part2 = 'Usando props para passar dados'
  const exercises2 = 7
  const part3 = 'Estado de um componente'
  const exercises3 = 14

  return (
    <div>
      <h1>{course}</h1>
      <p>
        {part1} {exercises1}
      </p>
      <p>
        {part2} {exercises2}
      </p>
      <p>
        {part3} {exercises3}
      </p>
      <p>Number of exercises {exercises1 + exercises2 + exercises3}</p>
    </div>
  )

}*/

export default App;
