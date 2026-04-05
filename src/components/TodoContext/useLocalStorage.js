import React from 'react';
function useLocalStorage(itemName, initializeValueDefault){
  const [item, setItem] = React.useState(initializeValueDefault);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);  

  

  React.useEffect(() => {
    setTimeout(() => {
      const itemTemp = ()=>{
        const localStorageItem = localStorage.getItem(itemName);
          let parseItem;    
          if(localStorageItem){
            parseItem = JSON.parse(localStorageItem);
          }else{    
            localStorage.setItem(itemName, JSON.stringify(initializeValueDefault));
            parseItem = initializeValueDefault;      
          }
          return parseItem;
      }

      try{
      
        setItem(itemTemp());
        setLoading(false);
        setError(false);
      }catch(error){
        setError(true);
        setLoading(false);
      }
    }, 5000);    
    
  });

  
  const saveItem=(newItem)=>{
    localStorage.setItem(itemName, JSON.stringify(newItem));
    setItem(newItem);
  }

  return {item, saveItem, loading, error};
}

export { useLocalStorage };