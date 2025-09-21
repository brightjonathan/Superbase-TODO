import { useEffect, useState } from 'react';
import './App.css';
import supabase from './Superbase.config';

const App = () => {

    const [todoList, setTodoList] = useState([]);
    const [newTodo, setNewTodo] = useState("");


     useEffect(() => {
       fetchTodos();
     }, []);

  const fetchTodos = async () => {
    const { data, error } = await supabase.from("TodoList").select("*");
    if (error) {
      console.log(error.message);
    } else {
      setTodoList(data);
    }
  };

const addTodo = async () => {
  try {

    // Trim whitespace
    const trimmedTodo = newTodo.trim();

    // Input validation
    if (!trimmedTodo) {
      alert("Todo cannot be empty!");
      return;
    }

    if (trimmedTodo.length > 200) {
      alert("Todo is too long! (max 200 characters)");
      return;
    }

    const newTodoData = {
      Name: trimmedTodo,
      isComplete: false,
    };

   const { data, error } = await supabase
    .from("TodoList")
    .insert([newTodoData])
    .select()
    .single();

    if (error) {
      console.log(error.message);
    } else {
      setTodoList([...todoList, data]);
      setNewTodo("");
    }
  } catch (error) {
    console.log(error.message);
  }
};

  const deleteTask = async (id) => {
    const { data, error } = await supabase
      .from("TodoList")
      .delete()
      .eq("id", id);

    if (error) {
      console.log("error deleting task: ", error);
    } else {
      setTodoList((prev) => prev.filter((todo) => todo.id !== id));
    }
  };

    const completeTask = async (id, isComplete) => {

    const { data, error } = await supabase
      .from("TodoList")
      .update({ isComplete: !isComplete })
      .eq("id", id);

    if (error) {
      console.log(error);
    } else {
      const updatedTodoList = todoList.map((todo) =>
        todo.id === id ? { ...todo, isComplete: !isComplete } : todo
      );
      setTodoList(updatedTodoList);
    }
  };



  return (
     <div>
      <h1>Todo List</h1>
      <div>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="New Todo..."
        />
        <button onClick={addTodo}> Add Todo Item</button>
      </div>
      <ul>
  {todoList.map((todo) =>
    todo ? (
      <li key={todo.id}>
        <p>{todo.Name ?? todo.name ?? "No name"}</p>
        <button onClick={() => completeTask(todo.id, todo.isComplete)}>
          {todo.isComplete ? "Undo" : "Complete Task"}
        </button>
        <button onClick={() => deleteTask(todo.id)}> Delete Task</button>
      </li>
    ) : null
  )}
</ul>

    </div>
  )
}

export default App;
