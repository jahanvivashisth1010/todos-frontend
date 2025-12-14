import React from 'react'
import { useState } from 'react'
import TodoStatus from '../Todos/TodoStatus';
import './TodoForm.css';
const TodoForm = (props) => {

  const [todosData, setTodosData] = useState({
   taskdescription:'',
   status:'',
   creationdate:''
  });

  const ChangeHandler=(event)=>{
    const { name, value } = event.target;
     console.log(name, value);
    setTodosData({ ...todosData, [name]: value });
     setTodosData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // console.log(todosData);
  }
   const statusdataHandler = (statusdata)=>{
   setTodosData((prev) => ({
    ...prev,
    status: statusdata,
  }));
  }

  const SubmitHandler =(event)=>{
    event.preventDefault();
    console.log("Todos form ", todosData);
    props.saveTodoData(todosData)
    setTodosData({
   taskdescription:'',
   status:'',
   creationdate:''
  });
  }
 
  return (
    <div className="todo-form-container">
  <div className="todo-form-card">
  <form className='todoform' onSubmit={SubmitHandler}>
  <div className="new-todo_controls">
    <div className="new-expense__control">
        <div className="new-expense__label">
          <label>Task Description</label>
          </div>
        <div className="new-expense__input">
          <input
            type="text"
            onChange={ChangeHandler}
            value={todosData.taskdescription}
            name="taskdescription"
          />
          </div>
        </div>
        <div className="new-expense__control">
          <div className="new-expense__label">
          <label>Status</label>
          </div>
          <div className="new-expense__input">
          <TodoStatus className="status-form" status={todosData.status} statusdataHandler={statusdataHandler}/>
          </div>
        </div>
        <div className="new-expense__control">
          <div className="new-expense__label">
          <label>Creation Date</label>
          </div>
          <div className="new-expense__input">
          <input
            type="date"
            name="creationdate"
            value={todosData.creationdate}
            onChange={ChangeHandler}
          />
          </div>
        </div>
      </div>
      <div className="new-expense__actions">
        <button type="submit">Add Todo</button>
      </div>
    </form>
    </div>
    </div>
  )
}

export default TodoForm