import { useState } from "react"; // [cite: 149]

function App() {
  const [task, setTask] = useState(""); // State for the input field [cite: 191, 217]
  const [todos, setTodos] = useState([]); // State for the array of todos

  // Function to add a new todo
  const addTodo = () => {
    if (task.trim() === "") return;
    const newTodo = { id: Date.now(), text: task, completed: false };
    setTodos([...todos, newTodo]); // Immutable update using spread operator
    setTask(""); // Clear input after adding [cite: 210]
  };

  // Function to delete a todo [cite: 231, 243]
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Function to mark as done
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Simple Todo App</h1>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task..."
      />
      <button onClick={addTodo}>Add Task</button>

      <ul>
        {/* Render list using .map()  */}
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{ textDecoration: todo.completed ? "line-through" : "none" }}
          >
            {todo.text}
            <button onClick={() => toggleComplete(todo.id)}>Done</button>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
