import { useEffect, useMemo, useState } from "react";
import { Plus, Sparkles, CheckCircle2, ListTodo } from "lucide-react";
import Header from "./components/Header";
import ToDoList from "./components/ToDoList";

const STORAGE_KEY = "taskflow-todos";

const initialTodos = [
  {
    id: crypto.randomUUID(),
    text: "Learn React component basics",
    completed: true,
  },
  {
    id: crypto.randomUUID(),
    text: "Build my first To-Do List",
    completed: false,
  },
  {
    id: crypto.randomUUID(),
    text: "Practice props and state",
    completed: false,
  },
];

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem(STORAGE_KEY);
      return savedTodos ? JSON.parse(savedTodos) : initialTodos;
    } catch {
      return initialTodos;
    }
  });

  const [newTodo, setNewTodo] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const completedCount = useMemo(
    () => todos.filter((todo) => todo.completed).length,
    [todos]
  );

  const pendingCount = todos.length - completedCount;

  const filteredTodos = useMemo(() => {
    if (filter === "active") {
      return todos.filter((todo) => !todo.completed);
    }

    if (filter === "completed") {
      return todos.filter((todo) => todo.completed);
    }

    return todos;
  }, [todos, filter]);

  const addTodo = (event) => {
    event.preventDefault();

    const text = newTodo.trim();

    if (!text) return;

    const todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };

    setTodos((currentTodos) => [todo, ...currentTodos]);
    setNewTodo("");
  };

  const toggleTodo = (id) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== id)
    );
  };

  const editTodo = (id, text) => {
    const trimmedText = text.trim();

    if (!trimmedText) return;

    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, text: trimmedText } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => !todo.completed)
    );
  };

  return (
    <div className="app-shell">
      <div className="background-orb orb-one" />
      <div className="background-orb orb-two" />

      <Header />

      <main className="main-content">
        <section className="hero-section">
          <div>
            <div className="eyebrow">
              <Sparkles size={16} />
              Get things done, without the stress!
            </div>

            <h1>
              Manage your tasks.
              <span>Master your day.</span>
            </h1>

            <p className="hero-copy">
              A simple task manager built with React functional components,
              state, props, and reusable UI.
            </p>
          </div>

          <div className="hero-stat">
            <div className="stat-icon">
              <CheckCircle2 size={22} />
            </div>
            <div>
              <strong>{completedCount}</strong>
              <span>completed</span>
            </div>
          </div>
        </section>

        <section className="todo-card" aria-label="To-do application">
          <div className="card-header">
            <div>
              <div className="title-row">
                <div className="title-icon">
                  <ListTodo size={21} />
                </div>
                <h2>My Tasks</h2>
              </div>
              <p>
                {todos.length === 0
                  ? "Your task list is empty."
                  : `${pendingCount} task${pendingCount === 1 ? "" : "s"} remaining`}
              </p>
            </div>

            {completedCount > 0 && (
              <button className="clear-button" onClick={clearCompleted}>
                Clear completed
              </button>
            )}
          </div>

          <form className="add-form" onSubmit={addTodo}>
            <input
              type="text"
              value={newTodo}
              onChange={(event) => setNewTodo(event.target.value)}
              placeholder="What needs to be done?"
              aria-label="New task"
              maxLength={120}
            />
            <button type="submit" className="add-button">
              <Plus size={20} />
              Add Task
            </button>
          </form>

          <div className="filters" role="tablist" aria-label="Task filters">
            {[
              ["all", "All"],
              ["active", "Active"],
              ["completed", "Completed"],
            ].map(([value, label]) => (
              <button
                key={value}
                className={filter === value ? "filter active" : "filter"}
                onClick={() => setFilter(value)}
                type="button"
                role="tab"
                aria-selected={filter === value}
              >
                {label}
              </button>
            ))}
          </div>

          <ToDoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </section>

        <footer className="footer">
          <span>Built with React + Vite</span>
          <span>•</span>
          <span>To Do</span>
        </footer>
      </main>
    </div>
  );
}

export default App;