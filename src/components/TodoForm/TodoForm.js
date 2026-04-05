import React from "react";
import "./TodoForm.css";
import { TodoContext } from "../TodoContext/TodoContext";




function TodoForm() {
  const {setOpenModal, addTodo} = React.useContext(TodoContext); 
  const [newTodo, setNewTodo] = React.useState('');
  
  const onSubmit = (event) => {
    event.preventDefault();
    console.log('enviando el formulario');
    addTodo(newTodo);
    setOpenModal(false);
  }

  const onCancel = () => {
    console.log('cancelando');
    setOpenModal(false);
  }

  const onChange = (event) => {
    console.log('cambiando el texto');
    setNewTodo(event.target.value);
  }

  return (
    <form >
      <label>Escribe tu nuevo TODO</label>
      <textarea placeholder="Cortar cebolla para el almuerzo" value={newTodo} onChange={onChange} />
      <div className="TodoForm-buttonContainer">
        <button type="button" className="TodoForm-button TodoForm-button--cancel" onClick={onCancel}>Cancelar</button>
        <button type="submit" className="TodoForm-button TodoForm-button--add" onClick={onSubmit}>Añadir</button>
      </div>
    </form>
  );
}   

export { TodoForm };