import { AddTaskForm } from "../../components/AddTaskForm";
import { Header } from "../../components/Header";
import { TaskList } from "../../components/TaskList";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import type { Filter, Task } from "../../types/task";

const FILTERS: Filter[] = ["all", "active", "done"];

const STARTER_TASKS: Task[] = [
  { id: "1", title: "Set up the project", done: true },
  { id: "2", title: "Build the components", done: false },
  { id: "3", title: "Submit Assignment 1", done: false },
];

export function TaskBoard() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", STARTER_TASKS);
  const [filter, setFilter] = useLocalStorage<Filter>("filter", "all");

  const add = (title: string) =>
    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title, done: false },
    ]);

  const toggle = (id: string) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );

  const remove = (id: string) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const edit = (id: string, title: string) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title } : t))
    );

  const openCount = tasks.filter((t) => !t.done).length;

  const visible = tasks.filter((t) =>
    filter === "all" ? true : filter === "done" ? t.done : !t.done
  );

  return (
    <main>
      <Header openCount={openCount} />
      <AddTaskForm onAdd={add} />

      <div className="row">
        {FILTERS.map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <TaskList
        tasks={visible}
        onToggle={toggle}
        onDelete={remove}
        onEdit={edit}
      />
    </main>
  );
}
