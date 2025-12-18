import { useReducer } from "react";
import TodoApp from "./TodoApp";

const todoReducer = (currItemList, action) => {  // itemsList = currItemList
  let newCurrItemList = currItemList;
  if(action.type === "New_Item"){
    newCurrItemList =[
      ...currItemList , { name : action.payload.name , date : action.payload.date }
    ];
  }else if(action.type === "Delete_Item"){
    newCurrItemList = currItemList.filter((item) => item.name !== action.payload);
  }
  return newCurrItemList;

};

function TodoApp2() {
  
  const [itemsList, dispatcherItemsList] = useReducer(todoReducer, [
    { name: "Milk", date: "2025-10-09" },
    { name: "Butter", date: "2025-10-09" },
    { name: "Butter Milk", date: "2025-10-09" },
  ]);

  let addItem = (name, date) => {
    const newItemAction = {
      type: "New_Item",
      payload: {
        name,
        date,
      },
    };
    dispatcherItemsList(newItemAction);
 
  };

  let deleteItem = (name) => {
      const deleteItemAction = {
        type: "Delete_Item",
        payload : name,
      };
      dispatcherItemsList(deleteItemAction);
  };
  
  return (
    <div>
      {/* Pass the whole list */}
      <TodoApp
        itemsList={itemsList}
        addItem={addItem}
        deleteItem={deleteItem}
      />
    </div>
  );
}

export default TodoApp2;
