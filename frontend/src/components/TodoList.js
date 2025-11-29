import React from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

function TodoList({ todos, onToggle, onDelete, onUpdate }) {
  const completedCount = todos.filter(todo => todo.completed).length;

  return (
    <div className="todo-list-container">
      {todos.length > 0 && (
        <div className="todo-stats">
          <span className="stats-text">
            {completedCount} of {todos.length} completed
          </span>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${(completedCount / todos.length) * 100}%` }}
            ></div>
          </div>
        </div>
      )}

      {todos.length === 0 ? (
        <div className="empty-state">
          <p>🎉 No todos yet! Add one to get started.</p>
        </div>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoList;
