import { useState } from "react";
import "./App.css";

const App = () => {
  const [todoTitle, setTodoTitle] = useState("");
  const [todoList, setTodoList] = useState([]);
  const [filter, setFilter] = useState("all");

  const submitHandler = (e) => {
    e.preventDefault();
    if (!todoTitle.trim()) return alert("Please provide a valid title");

    const newTodo = {
      id: Date.now().toString(),
      title: todoTitle,
      isCompleted: false,
    };
    setTodoList([...todoList, newTodo]);
    setTodoTitle("");
  };
  const removeHandler = (todoId) => {n
    setTodoList(todoList.filter((todo) => todo.id !== todoId));
  };
  const updateHandler = (todoId) => {
    setTodoList(
      todoList.map((todo) =>
        todo.id === todoId
          ? { ...todo, isCompleted: !todo.isCompleted }
          : todo
      )
    );
  };
  const filteredTodos = todoList.filter((todo) => {
    if (filter === "active") return !todo.isCompleted;
    if (filter === "completed") return todo.isCompleted;
    return true;
  });
  return (
    <div className="app-container">
      <div className="todo-card">
        <h2 className="title">Todo App</h2>

        <div className="filter-btns">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}>
            All
          </button>
          <button
            className={filter === "active" ? "active" : ""}
            onClick={() => setFilter("active")}>
            Active
          </button>
          <button
            className={filter === "completed" ? "active" : ""}
            onClick={() => setFilter("completed")}>
            Completed
          </button>
        </div>

        <form className="todo-form" onSubmit={submitHandler}>
          <input
            type="text"
            placeholder="Add a Todo"
            value={todoTitle}
            onChange={(e) => setTodoTitle(e.target.value)}/>
          <button type="submit" className="add-btn">
            Add
          </button>
        </form>

        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <input
                type="checkbox"
                checked={todo.isCompleted}
                onChange={() => updateHandler(todo.id)}/>
              <span
                className={todo.isCompleted ? "completed" : ""}>
                {todo.title}
              </span>
              <button
                className="delete-btn"
                onClick={() => removeHandler(todo.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default App;
