import React from 'react';
import '../css/TodosLoading.css';
import { TodoContext } from '../../TodoContext/TodoContext';
function TodosLoading() {
    const { loading } = React.useContext(TodoContext);

    if(loading){
        return <>
            
            <div className="LoadingTodo-container">
               <span className="LoadingTodo-completeIcon"></span>
               <p className="LoadingTodo-text">Estamos cargando, no desesperes...</p>
               <span className="LoadingTodo-deleteIcon"></span>
            </div>
        </>
    }else{
        return <></>;
    }    
};

export { TodosLoading };    