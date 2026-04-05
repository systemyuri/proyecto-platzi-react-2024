import React from "react";
import { TodoContext } from "../../TodoContext/TodoContext";

function EmptyTodos() {
    const {loading,error,searchedTodos} = React.useContext(TodoContext);
    if(!loading && !error && searchedTodos.length === 0){
        return <p>¡Crea tu primer TODO!</p>
    }else{
        return <></>;
    }   
}
export { EmptyTodos };