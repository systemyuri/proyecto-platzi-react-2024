import React from "react";
import { CreateTodoButton } from "../CreateTodoButton/jsx/CreateTodoButton";
import { EmptyTodos } from "../EmptyTodos/jsx/EmptyTodos";
import { TodoContext } from "../TodoContext/TodoContext";
import { TodoCounter } from "../TodoCounter/jsx/TodoCounter";
import { TodoItem } from "../TodoList/jsx/TodoItem";
import { TodoList } from "../TodoList/jsx/TodoList";
import { TodoSearch } from "../TodoSearch/jsx/TodoSearch";
import { TodosError } from "../TodosError/jsx/TodosError";
import { TodosLoading } from "../TodosLoading/jsx/TodosLoading";
import { Modal } from "../Modal/Modal";
import { TodoForm } from "../TodoForm/TodoForm";


function AppUI() {
  const {loading,searchedTodos,completeTodos,deleteTodos,openModal,setOpenModal} = React.useContext(TodoContext);
  return <>         
    <TodoCounter />
    <TodoSearch />

    <TodoList>
            <TodosLoading />
            <TodosError  />
            <EmptyTodos  />  

            {!loading && searchedTodos.map(todo => (
              <TodoItem
                key={todo.text}
                text={todo.text}
                completed={todo.completed}
                onComplete={() => completeTodos(todo.text)}
                onDelete={() => deleteTodos(todo.text)}
              />
            ))}
    </TodoList>              
    <CreateTodoButton setOpenModal={setOpenModal} />
    {openModal && (
      <Modal >
        <TodoForm />
      </Modal>  
      )      
    }
  </>
}

export { AppUI };