"use client";
import axios from "axios";
import { useEffect, useState } from "react";



export default function newTodo() {
  const [todos, setTodo] = useState([]);

  const getTodos = () => {
    axios
      .get("https://dummyjson.com/todos")
      .then((res) => {
        console.log("Data", res.data);
        setTodo(res.data.todos);
      })
      .catch((error) => {
        console.log("Something went wrong");
      });
  };
  useEffect(() => {
    getTodos();
  }, [])
  return (
    <div>
      {todos?.map((todo) => {
        return (
          <div>
            <li>
              {todo.id}- {todo.todo}
            </li>
          </div>
        );
      })}
    </div>
  );
}
