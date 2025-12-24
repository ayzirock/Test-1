const Items = ({ todo, deleteTodo, setEditTodo }) => {
  return (
    <li className="flex justify-between items-center bg-gray-50 p-2 rounded">
      <span>{todo.text}</span>

      <div className="space-x-2">
        <button
          onClick={() => setEditTodo(todo)}
          className="bg-blue-500 text-white px-4 hover:underline"
        >
          Edit
        </button>

        <button
          onClick={() => deleteTodo(todo.id)}
          className="bg-red-500 text-white px-4 hover:underline"
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default Items;
