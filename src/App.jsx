import { useEffect, useState } from "react";
import List from "./components/List";
import Form from "./components/Form";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [editTodo, setEditTodo] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("todos"));
    if (data) setTodos(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addOrUpdateTodo = (todo) => {
    if (editTodo) {
      setTodos(
        todos.map((t) => (t.id === editTodo.id ? { ...t, text: todo.text } : t))
      );
      setEditTodo(null);
    } else {
      setTodos([...todos, todo]);
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">To-Do List</h1>

        <Form addOrUpdateTodo={addOrUpdateTodo} editTodo={editTodo} />

        <List todos={todos} deleteTodo={deleteTodo} setEditTodo={setEditTodo} />
      </div>
    </div>
  );
};

export default App;
