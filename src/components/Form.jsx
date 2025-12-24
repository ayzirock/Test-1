import { useEffect, useState } from "react";

const TodoForm = ({ addOrUpdateTodo, editTodo }) => {
  const [text, setText] = useState("");

  useEffect(() => {
    if (editTodo) setText(editTodo.text);
  }, [editTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    addOrUpdateTodo({
      id: editTodo ? editTodo.id : Date.now(),
      text,
    });

    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        className="flex-1 border rounded px-3 py-2 "
        placeholder="Enter your task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
      >
        {editTodo ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default TodoForm;
