import React, { useEffect } from 'react';

import { AppUI } from './AppUI';
import { TodoProvider } from '../TodoContext/TodoContext';


function App() {

  console.log("Renderizando App Todo");
 
  return (
    <>
      <TodoProvider>
        <AppUI />|
      </TodoProvider>
    </>
  );
}

export default App;
