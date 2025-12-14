import React from 'react';
import "./TodoCreation.css";
const TodoCreation = ({date}) => {
  if (!date || isNaN(new Date(date))) {
    return <div className="todo-creation">No Date</div>;
  }
  const month =date.toLocaleString("en-US",{ month: "long"});
  const year = date.getFullYear();
  const day = date.toLocaleString("en-US" , { day: "2-digit"});
  return (
    <div className='todo-creation'>
      <div className="todo-creation__month">{month}</div>
      <div className="todo-creation__year">{year}</div>
      <div className="todo-creation__day">{day}</div>
    </div>
  )
}

export default TodoCreation