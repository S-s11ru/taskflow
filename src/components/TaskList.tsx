import type { Task } from "../types/task";
import { TaskCard } from "./TaskCard";

interface Props {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

export function TaskList({
  tasks,
  onToggle,
  onDelete,
  onEdit,
}: Props) {
  if (tasks.length === 0) {
    return <p>No tasks here. Add one or change the filter.</p>;
  }

  return (
    <ul>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={() => onToggle(task.id)}
          onDelete={() => onDelete(task.id)}
          onEdit={(title) => onEdit(task.id, title)}
        />
      ))}
    </ul>
  );
}
