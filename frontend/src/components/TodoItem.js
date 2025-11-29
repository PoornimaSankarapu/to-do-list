import React, { useState } from 'react';
import './TodoItem.css';

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.title);
  const [isLoading, setIsLoading] = useState(false);

  const handleSaveEdit = async () => {
    if (editValue.trim() === '') return;

    setIsLoading(true);
    try {
      await onUpdate(todo.id, { title: editValue });
      setIsEditing(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditValue(todo.title);
    setIsEditing(false);
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id, todo.completed)}
          disabled={isLoading || isEditing}
        />
        
        {isEditing ? (
          <input
            type="text"
            className="todo-edit-input"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            autoFocus
            disabled={isLoading}
          />
        ) : (
          <span className="todo-text">{todo.title}</span>
        )}
      </div>

      <div className="todo-actions">
        {isEditing ? (
          <>
            <button
              className="action-btn save-btn"
              onClick={handleSaveEdit}
              disabled={isLoading}
              title="Save"
            >
              ✓
            </button>
            <button
              className="action-btn cancel-btn"
              onClick={handleCancelEdit}
              disabled={isLoading}
              title="Cancel"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              className="action-btn edit-btn"
              onClick={() => setIsEditing(true)}
              disabled={isLoading}
              title="Edit"
            >
              ✎
            </button>
            <button
              className="action-btn delete-btn"
              onClick={() => onDelete(todo.id)}
              disabled={isLoading}
              title="Delete"
            >
              🗑
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default TodoItem;
