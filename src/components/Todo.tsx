import React, { useEffect, useRef, useState } from "react";
import type { TodoFace } from "../interface/interface";

interface TodoComponentProps {
  todo: TodoFace;
  onSave(id: number, newText: string): void;
  onDelete(id: number): void;
  changeDoneState(id: number, newState: boolean): void;
}

const Todo = ({
  todo,
  onSave,
  onDelete,
  changeDoneState,
}: TodoComponentProps) => {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.text);
  const [doneState, setDoneState] = useState(todo.done);

  const finish = () => {
    onSave(todo.id, text.trim() || todo.text);
    setEditing(false);
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDoneState(e.target.checked);
    changeDoneState(todo.id, !doneState);
  };

  // console.log(doneState);

  return editing ? (
    <div className="border-2 border-secondary flex items-center justify-between py-1.5 rounded-lg ">
      <div className=" ml-3  flex  w-[85%]">
        <input type="checkbox" className="accent-primary" name="" id="" />
        <input
          autoFocus
          value={text}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setText(e.target.value)
          }
          onBlur={finish}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === "Enter") finish();
            if (e.key === "Escape") {
              setText(todo.text);
              setEditing(false);
            }
          }}
          className="ml-3 w-full  pl-2  outline-secondary text-fourth font-semibold w-[70%] "
          type="text"
        />
      </div>

      <i
        className="fa-solid fa-trash text-red-500 mr-3 cursor-pointer"
        onClick={() => onDelete(todo.id)}
      ></i>
    </div>
  ) : (
    <div className="border-2 border-secondary flex items-center justify-between py-1.5 rounded-lg ">
      <div className=" ml-3  flex">
        <input
          type="checkbox"
          checked={doneState}
          onChange={handleCheckboxChange}
          className="accent-primary"
          name=""
          id=""
        />

        <span
          onDoubleClick={() => setEditing(true)}
          className={`ml-3 text-fourth font-semibold ${doneState ? "line-through" : "none" }`}
        >
          {todo.text}
        </span>
      </div>
      <i
        className="fa-solid fa-trash text-red-500 mr-3 cursor-pointer"
        onClick={() => onDelete(todo.id)}
      ></i>
    </div>
  );
};

export default Todo;
