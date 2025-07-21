import { useState } from 'react';

export default function Task({ task, toggleTask, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempText, setTempText] = useState(task.text);

  const handleEdit = () => {
    if (isEditing) {
      editTask(task.id, tempText);
    }
    setIsEditing(!isEditing);
  };

  return (
    <div className="task-content">
      <div className="task-main">
        {isEditing ? (
          <input
            value={tempText}
            onChange={(e) => setTempText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleEdit();
            }}
            autoFocus
          />
        ) : (
          <span
            className={task.done ? 'done' : ''}
            onClick={() => toggleTask(task.id)}
          >
            {task.text}
          </span>
        )}
        <div className="task-actions">
          <button onClick={handleEdit}>{isEditing ? 'Save' : 'Edit'}</button>
          <button onClick={() => deleteTask(task.id)}>Delete</button>
        </div>
      </div>
      <small>
        Priority: {task.priority} | {new Date(task.createdAt).toLocaleString()}
      </small>
    </div>
  );
}
