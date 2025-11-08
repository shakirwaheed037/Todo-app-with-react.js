import React from "react";

const TodoItem = ({ todoitem, tododate, onDeleteClick }) => {
  return (
    <div className="todo-row">
      <div className="todo-text">{todoitem}</div>
      <div className="todo-date">{tododate}</div>
      <button className="delete-btn" onClick={() => onDeleteClick(todoitem)}>
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
