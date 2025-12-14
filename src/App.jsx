import React from 'react'
import './App.css'
import Todos from './components/Todos/Todos.jsx'
import NewTodo from './components/NewTodo/NewTodo.jsx';
import { useEffect } from 'react';
import { useState } from 'react';
function App() {
  
  // let dummytodos = [
  //   {
  //     id: "t1",
  //     taskdescription: "Morning Walk",
  //     status: "pending",
  //     creationdate: new Date(2025, 9, 1),
  //   },
  //   {
  //     id: "t2",
  //     taskdescription: "Eat Food",
  //     status: "pending",
  //     creationdate: new Date(2025, 9, 11),
  //   },
  //   {
  //     id: "t3",
  //     taskdescription: "Cleaning the Room",
  //     status: "pending",
  //     creationdate: new Date(2025, 9, 12),
  //   },
  //   {
  //     id: "t4",
  //     taskdescription: "Drinking Water",
  //     status: "pending",
  //     creationdate: new Date(2025, 9, 12),
  //   },
  // ];
 
  const [todolistdata, settodolistdata] = useState([])
  useEffect(() => {
    const fetchdata = async() =>{
      const api = await fetch('http://localhost:5000/api/todos');
      const data = await api.json();
      // console.log(data);
      const formmatedDate = data.map((item)=>({
        ...item,
         creationdate: new Date(item.creationdate),
      }));
       settodolistdata(formmatedDate);
      console.log(formmatedDate);
    }
  fetchdata();
   
  }, [])
   
  const FinalTodosDataHandler =async(finaltododatahandler)=>{
     console.log("App Data ", finaltododatahandler);
     try{
        const adddata  = await fetch('http://localhost:5000/api/todos', {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(finaltododatahandler),
        });
        const savedTodo = await adddata.json();
        
         savedTodo.creationdate = new Date(savedTodo.creationdate);
         settodolistdata((prev)=>
         [savedTodo, ...prev]
        );
     } catch(error){
      console.error("Error adding expense:", error);
     }
  }

  const onDeleteTodoHandler = async (id) =>{
  //  console.log(id);
   await fetch(`http://localhost:5000/api/todos/${id}`, {
      method: "DELETE",
    });
    settodolistdata((prev)=> prev.filter((todo)=> todo._id !== id))
  }

  const onStatusUpdatechange = async (id, newStatus) => {
  try {
    const res = await fetch(`http://localhost:5000/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });

    const updatedTodo = await res.json();

    // 🔥 STATE UPDATE — UI change yahin se hota hai
    settodolistdata((prev) =>
      prev.map((todo) =>
        todo._id === id
          ? { ...todo, status: updatedTodo.status }
          : todo
      )
    );
  } catch (error) {
    console.log("Error comes on updation", error);
  }
};

  return (
    <>
      <div className="main-container">
        <div className="todos-banner">
                  <h1 className="title">TaskSync</h1>
      <h3 className="punchline">Sync your goals with your actions.</h3>
      <NewTodo FinalTodosData={FinalTodosDataHandler} />
        </div>
      <Todos todo ={todolistdata} onDeleteTodo = {onDeleteTodoHandler} onStatechange={onStatusUpdatechange}/>
      </div>
    </>
  )
}

export default App
