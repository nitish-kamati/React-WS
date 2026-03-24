import React, { useState } from 'react'
import "./App.css";
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

const App = () => {

  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(0);


  const handleSumbit = (e) => {
    e.preventDefault();

      if(editId) {
        const editodo= todos.find((i) => i.id === editId);
        const updatedtodos = todos.map((t) => 
          t.id === editodo.id 
          ? (t = {id : t.id, todo})
          : {id : t.id , todo: t.todo}
      );
        setTodos(updatedtodos);
        setEditId(0);
        setTodo("");
        return;
      }

      if(todo !== ''){
      setTodos([{id:`${todo}-${Date.now()}` , todo}, ...todos]);
      setTodo("");
    }
  };

  const handdleDelete = (id) => {
    const deltodo = todos.filter((to)=> to.id !== id);
    setTodos([...deltodo]);
  };

  const handleEdit = (id) =>{

    const editodo = todos.find((i)=>i.id === id);  
    setTodo(editodo.todo);
    setEditId(id);
  }

  return (
  <div className='App'>
    <div className='container'>
      <h1>Todo List App</h1>

      <TodoForm
        handleSumbit = {handleSumbit}
        todo = {todo}
        editId = {editId}
        setTodo = {setTodo}
      />

      <TodoList
        todos = {todos}
        handleEdit = {handleEdit}
        handdleDelete = {handdleDelete}
      />
      
    </div>    
  </div>
  )
};

export default App;