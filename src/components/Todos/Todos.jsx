import React from 'react'
import Card from '../UI/Card.jsx'
import TodoItem from './TodoItem.jsx'
import './Todos.css'
const Todos = (props) => {
  const onStatusChange =(id,statusdata) =>{
     console.log(id,statusdata);
     props.onStatechange(id,statusdata);
  }
  return (
    <Card className='todos'>{props.todo.map((todo)=>
    <TodoItem
    key={todo._id || todo.id}
    id={todo._id || todo.id}
    date={todo.creationdate}
    title={todo.taskdescription}
    status={todo.status}
    onDelete={props.onDeleteTodo}
    onStatusChange ={onStatusChange} 
    />
    )}
    
    </Card>
  )
}

export default Todos;