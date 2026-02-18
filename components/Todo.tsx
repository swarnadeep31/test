"use client";
import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};
export default function Todo() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  function setAdd() {
    if (!input.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
    setInput("");
  }

  function deleteTodo(id: number) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function toggleTodos(id: number) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }
  return (
    <div className="grid justify-center items-center gap-5">
      <div className="flex items-center justify-center">TODO APP</div>
      <div className="flex gap-5">
        <Input
          placeholder="enter the task"
          className="border-2 flex items-center justify-center p-2 rounded-2xl"
          onChange={(e) => setInput(e.target.value)}
          value={input}
        />
        <Button
          className="bg-blue-700 text-white p-2 rounded-2xl cursor-pointer"
          onClick={setAdd}>
          submit
        </Button>
      </div>

      <Card className="w-full max-w-md mx-auto mt-6 p-4 shadow-lg rounded-2xl">
          {todos.map((todo) => (
            <CardContent
              key={todo.id}
              className="flex items-center justify-between p-3 rounded-xl border hover:bg-gray-50 transition">
              <span
                onClick={() => toggleTodos(todo.id)}
                className={`cursor-pointer text-base font-medium transition ${
                  todo.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800 hover:text-black"
                }`}>
                {todo.text}
              </span>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => deleteTodo(todo.id)}
                className="cursor-pointer">
                Delete
              </Button>
            </CardContent>
          ))}
      </Card>
    </div>
  );
}
