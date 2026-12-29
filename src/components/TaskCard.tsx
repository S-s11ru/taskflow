import { useState, type FormEvent } from "react";
import type { Task } from "../types/task";

interface Props {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: (title: string) => void;
}

export function TaskCard({ task, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  const startEdit = () => {
    setDraft(task.title);
    setEditing(true);
  };

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (draft.trim()) onEdit(draft.trim());
    setEditing(false);
  };

  return (
    <li className="row">
      <input
        type="checkbox"
        checked={task.done}
        onChange={onToggle}
        aria-label={`Toggle ${task.title}`}
      />

      {editing ? (
        <form onSubmit={save} className="row grow">
          <input
            autoFocus
            value={draft}
            aria-label="Edit title"
            onChange={(e) => setDraft(e.target.value)}
          />
          <button type="submit">Save</button>
          <button type="button" onClick={() => setEditing(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <>
          <span className={task.done ? "grow done" : "grow"}>
            {task.title}
          </span>
          <button onClick={startEdit}>Edit</button>
          <button onClick={onDelete}>Delete</button>
        </>
      )}
    </li>
  );
}
