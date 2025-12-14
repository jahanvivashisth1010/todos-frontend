import React from 'react'
import Card from '../UI/Card.jsx'
import TodoCreation from './TodoCreation.jsx'
import './TodoItem.css'
import TodoStatus from './TodoStatus.jsx'
const TodoItem = (props) => {

  const deletetodoHandler=()=>{
    props.onDelete(props.id);
  }
  const statusdataHandler = (newStatus) =>{
    props.onStatusChange(props.id, newStatus)
  }
  return (
    <Card className="todo-item">
      <div className="todocreationdate">
      <TodoCreation date={props.date}/>
      </div>
      <div className="todo-description">
<div className="todo-title">
<h2>{props.title}</h2>
 </div>

<div className="todostatus">
  <TodoStatus 
  className="status-list" 
  status={props.status} 
  statusdataHandler={statusdataHandler}
  />
</div>
<button className="delete-btn" onClick={deletetodoHandler}>
          🗑️
        </button>
      </div>
 
    </Card>
  )
}

export default TodoItem