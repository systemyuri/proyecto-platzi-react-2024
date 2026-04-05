import React from 'react';
import { TodoContext } from '../../TodoContext/TodoContext';
import '../css/TodoCounter.css';

function TodoCounter() {
  const {completed, total} = React.useContext(TodoContext);
  return (    
      <h1 className="TodoCounter">
      Has completado <span>{completed}</span> de <span>{total}</span> TODOs
    </h1>   
  )
}

export { TodoCounter };
