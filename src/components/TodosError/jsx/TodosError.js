import React from "react";
import { TodoContext } from "../../TodoContext/TodoContext";

function TodosError()
{
    const {error} = React.useContext(TodoContext);
    if(error){
        return <p>Ocurrió un error</p>
    }else{
        return <></>;
    }    
};

export { TodosError };    