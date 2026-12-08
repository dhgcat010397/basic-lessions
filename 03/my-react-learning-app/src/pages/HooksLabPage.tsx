import { useMemo, useReducer, useState, type FormEvent } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

type TodoAction =
  | { type: "added"; title: string }
  | { type: "toggled"; id: number }
  | { type: "removed"; id: number };

function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case "added":
      return [...state, { id: Date.now(), title: action.title, completed: false }];
    case "toggled":
      return state.map((todo) =>
        todo.id === action.id ? { ...todo, completed: !todo.completed } : todo,
      );
    case "removed":
      return state.filter((todo) => todo.id !== action.id);
    default:
      return state;
  }
}

export function HooksLabPage() {
  const [name, setName] = useLocalStorage("react-lab-name", "");
  const [draft, setDraft] = useState("");
  const [filter, setFilter] = useState("");
  const [todos, dispatch] = useReducer(todoReducer, [
    { id: 1, title: "Ôn lại Rules of Hooks", completed: true },
    { id: 2, title: "Tạo custom hook đầu tiên", completed: false },
  ]);
  const visibleTodos = useMemo(
    () => todos.filter((todo) => todo.title.toLowerCase().includes(filter.toLowerCase())),
    [todos, filter],
  );

  const addTodo = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    dispatch({ type: "added", title });
    setDraft("");
  };

  return (
    <>
      <div className="page-heading">
        <p className="eyebrow">INTERACTIVE PLAYGROUND · HOOKS</p>
        <h1>Logic tái sử dụng,<br /><span>UI luôn đồng bộ.</span></h1>
        <p className="hero-description">Thử state, reducer, derived data và custom hook ngay trong trình duyệt.</p>
      </div>
      <div className="lab-grid">
        <section className="card lab-card">
          <p className="eyebrow">CUSTOM HOOK · useLocalStorage</p>
          <h2>Giữ lại tên của bạn</h2>
          <p className="muted">Giá trị được lưu ở localStorage và tồn tại sau khi tải lại trang.</p>
          <label className="field-label" htmlFor="learner-name">Tên hiển thị</label>
          <input id="learner-name" className="text-input" value={name} onChange={(event) => setName(event.target.value)} placeholder="Ví dụ: Linh" />
          <div className="preview-box"><span>Preview</span><strong>{name ? `Chào ${name}!` : "Nhập tên để xem trước"}</strong></div>
        </section>
        <section className="card lab-card">
          <p className="eyebrow">useReducer · useMemo</p>
          <h2>Task board mini</h2>
          <form className="inline-form" onSubmit={addTodo}>
            <label className="sr-only" htmlFor="new-task">Tên công việc</label>
            <input id="new-task" className="text-input" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Thêm công việc..." />
            <button className="button button-primary" type="submit">Thêm</button>
          </form>
          <label className="field-label" htmlFor="filter-task">Lọc công việc</label>
          <input id="filter-task" className="text-input" value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Tìm theo tên..." />
          <ul className="todo-list">
            {visibleTodos.map((todo) => (
              <li key={todo.id}>
                <label className={todo.completed ? "todo-done" : ""}>
                  <input type="checkbox" checked={todo.completed} onChange={() => dispatch({ type: "toggled", id: todo.id })} />
                  {todo.title}
                </label>
                <button className="icon-button" aria-label={`Xóa ${todo.title}`} onClick={() => dispatch({ type: "removed", id: todo.id })}>×</button>
              </li>
            ))}
            {visibleTodos.length === 0 && <li className="muted">Không tìm thấy công việc.</li>}
          </ul>
        </section>
      </div>
      <section className="concept-strip">
        <div><strong>useState</strong><span>State đơn giản của component.</span></div>
        <div><strong>useReducer</strong><span>Nhiều hành động trên cùng một state.</span></div>
        <div><strong>useMemo</strong><span>Cache kết quả tính toán khi cần.</span></div>
        <div><strong>Custom hook</strong><span>Tái sử dụng logic, không phải UI.</span></div>
      </section>
    </>
  );
}
