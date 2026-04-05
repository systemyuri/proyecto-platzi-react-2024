import React from "react";
import { useLocalStorage } from "./useLocalStorage";

const TodoContext = React.createContext();

const defaultTodos = [
  { text: 'Cortar cebolla', completed: true },
  { text: 'Tomar el Curso de Intro a React.js', completed: false },
  { text: 'Llorar con la Llorona', completed: false },
  { text: 'LALALALALA', completed: false },
  { text: 'Cortar limon', completed: true },
  { text: 'Llorar al cortar cebolla', completed: false },
];

function TodoProvider({children}){   
    const {
    item: todos
    , saveItem: setTodos
    , loading
    ,error
  } = useLocalStorage('TODOS_V1', defaultTodos); 
  const [searchValue, setSearchValue] = React.useState(''); 
  const [openModal, setOpenModal] = React.useState(false);

  const completedTodos = todos.filter(todo => !!todo.completed).length;
  const totalTodos = todos.length;  
  const searchedTodos = todos.filter(todo => {
    const todoText = todo.text.toLowerCase();
    const searchText = searchValue.toLowerCase();
    return todoText.includes(searchText);
  });
    const completeTodos = (text) => {
        const todoIndex = todos.findIndex(todo => todo.text === text);
        const newTodos = [...todos];
        newTodos[todoIndex].completed = !newTodos[todoIndex].completed;
        setTodos(newTodos);  
    }

    const deleteTodos = (text) => {
        const todoIndex = todos.findIndex(todo => todo.text === text);
        const newTodos = [...todos];
        newTodos.splice(todoIndex, 1);
        setTodos(newTodos);
    }

    const addTodo = (text) => {
        const newTodos = [...todos];
        newTodos.push({text, completed: false});
        setTodos(newTodos);
    }

    return (
        <TodoContext.Provider 
            value={{
                loading,
                error,
                totalTodos,
                completedTodos,
                searchValue,
                setSearchValue, 
                searchedTodos,
                completeTodos,
                deleteTodos,
                openModal,
                setOpenModal,
                addTodo

            }}
        >
            {children}
        </TodoContext.Provider>
    );

} 

export { TodoContext, TodoProvider };