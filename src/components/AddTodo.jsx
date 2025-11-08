import React, { useState } from "react";

const AddTodo = ({onNewItem}) => {
 const [todoName , setTodoName] = useState();
  const [dueDate , setDueDate] = useState();
 
 
const handleNameChange = (event) => {
 setTodoName(event.target.value)
}

const handleDateChange = (event) => {
setDueDate(event.target.value)
}

const handleAddButtonClicked = ( )=> {
  onNewItem (todoName , dueDate);
  setTodoName("");
  setDueDate("");
}


  return (
    <div className="add-todo-container">
      <input type="text" placeholder="Enter your daily routine ..." value={todoName} onChange={handleNameChange}/>
      <input type="date" value={dueDate} onChange={handleDateChange} />
      <button onClick={handleAddButtonClicked}>Add</button>

    </div>
  );
};

export default AddTodo;
