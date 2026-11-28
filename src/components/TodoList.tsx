import type React from "react";
import Todo from "./Todo";
import { useEffect, useRef, useState } from "react";
import type { TodoFace } from "../interface/interface";

const TodoList = () => {
  const [id, setId] = useState<number>(0);
  const [todos, setTodos] = useState<TodoFace[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    let allTodos = localStorage.getItem("todos");

    if (allTodos !== null) {
      setTodos(JSON.parse(allTodos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    setId((i) => i + 1);
    setTodos([...todos, { id: id, text: text, done: false }]);

    setText("");

  }

  const saveTodo = (id : number, newText : string) =>{
    
    setTodos(todos.map(t => t.id === id ? {...t,text:newText} : t))
  }

  const changeDoneState = (id: number , newState : boolean) =>{
    setTodos(todos.map(t => t.id === id ? {...t,done:newState} : t))
  }



  const deleteTodo = (id:number) =>{
    setTodos(todos.filter(t => t.id !== id))
  }


  

  return (
    <div className="w-[40%] min-h-[70%] bg-white-400 bg-tertiary rounded-lg px-6 my-4">
      <h1 className="text-xl font-extrabold text-secondary mt-4">To-Do list</h1>

      <form onSubmit={handleSubmit} className="mt-4  flex justify-between">
        <input
          type="text"
          required
          value={text}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setText(e.target.value)
          }
          className="border-2 w-[80%] outline-none border-secondary text-fourth py-1.5 px-2 rounded-lg"
          placeholder="Add your task"
        />
        <button
          type="submit"
          className="bg-secondary py-1.5 px-5 font-extrabold cursor-pointer text-fourth fon rounded-lg ml-2 border-2 border-secondary"
        >
          Add
        </button>
      </form>

      <div className="my-3 flex flex-col gap-2">
        {todos.map((item, idx) => {
          return <Todo todo={item} onSave={saveTodo} onDelete={deleteTodo} changeDoneState={changeDoneState}  key={idx} />;
        })}
      </div>
    </div>
  );
};

export default TodoList;
