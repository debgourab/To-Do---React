import { useEffect, useState } from "react";
import { Check, Pencil, Trash2, X } from "lucide-react";

function ToDoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  useEffect(() => {
    setEditText(todo.text);
  }, [todo.text]);

  const saveEdit = () => {
    const text = editText.trim();

    if (!text) return;

    onEdit(todo.id, text);
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      saveEdit();
    }

    if (event.key === "Escape") {
      cancelEdit();
    }
  };

  return (
    <article className={todo.completed ? "todo-item completed" : "todo-item"}>
      <button
        type="button"
        className="check-button"
        onClick={() => onToggle(todo.id)}
        aria-label={
          todo.completed ? "Mark task as incomplete" : "Mark task as complete"
        }
      >
        {todo.completed && <Check size={15} strokeWidth={3} />}
      </button>

      <div className="task-content">
        {isEditing ? (
          <input
            className="edit-input"
            value={editText}
            onChange={(event) => setEditText(event.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            maxLength={120}
            aria-label="Edit task"
          />
        ) : (
          <span className="task-text">{todo.text}</span>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button
              type="button"
              className="icon-button save"
              onClick={saveEdit}
              aria-label="Save task"
              title="Save"
            >
              <Check size={17} />
            </button>
            <button
              type="button"
              className="icon-button"
              onClick={cancelEdit}
              aria-label="Cancel editing"
              title="Cancel"
            >
              <X size={17} />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="icon-button"
              onClick={() => setIsEditing(true)}
              aria-label="Edit task"
              title="Edit"
            >
              <Pencil size={16} />
            </button>
            <button
              type="button"
              className="icon-button delete"
              onClick={() => onDelete(todo.id)}
              aria-label="Delete task"
              title="Delete"
            >
              <Trash2 size={16} />
            </button>
          </>
        )}
      </div>
    </article>
  );
}

export default ToDoItem;