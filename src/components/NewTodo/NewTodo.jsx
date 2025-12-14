import React from 'react'
import TodoForm from './TodoForm.jsx'


const NewTodo = (props) => {
  const saveTodoDataHandler =(saveTodoData)=>{
  console.log("Parent Data ", saveTodoData)
    const todoData = {
      ...saveTodoData,
      creationdate: new Date(saveTodoData.creationdate),
      id: Math.random().toString(),
    };
  console.log("Parent Data ", todoData);
  props.FinalTodosData(todoData);
}
  return (
    <div className='new-todo'>
        <TodoForm saveTodoData={saveTodoDataHandler}/>
    </div>
  )
}

export default NewTodo