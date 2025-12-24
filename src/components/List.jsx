import Items from "./Items";

const List = ({ todos, deleteTodo, setEditTodo }) => {
  if (todos.length === 0) {
    return <p className="text-center text-gray-500">No tasks yet</p>;
  }

  return (
    <ul className="">
      {todos.map((todo) => (
        <Items
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          setEditTodo={setEditTodo}
        />
      ))}
    </ul>
  );
};

export default List;
