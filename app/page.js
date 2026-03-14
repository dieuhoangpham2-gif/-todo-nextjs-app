"use client";

import { useState, useEffect } from "react";
import {
  PlusCircle,
  ListTodo,
  Trash2,
  CheckCircle2,
  Circle,
  ClipboardList,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { v4 as uuidv4 } from "uuid";
import toast, { Toaster } from "react-hot-toast";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("todo-tasks");
    if (saved) setTasks(JSON.parse(saved));
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("todo-tasks", JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const addTask = (e) => {
    e.preventDefault();

    if (!inputValue.trim()) {
      return toast.error("Nhập công việc đi bạn ơi!");
    }

    setTasks([
      {
        id: uuidv4(),
        text: inputValue,
        completed: false,
      },
      ...tasks,
    ]);

    setInputValue("");
    toast.success("Thêm thành công!");
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed }
          : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
    toast.success("Đã xóa!");
  };

  const filteredTasks = tasks.filter((t) =>
    filter === "active"
      ? !t.completed
      : filter === "completed"
      ? t.completed
      : true
  );

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-8">
      <Toaster position="top-center" />

      <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-6 sm:p-8 flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between mb-8 border-b pb-5">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-2xl text-blue-600">
              <ListTodo size={28} />
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Công việc
            </h1>
          </div>

          <div className="text-sm font-semibold text-blue-600 bg-blue-50 px-4 py-2 rounded-full">
            {tasks.filter((t) => t.completed).length} / {tasks.length}
          </div>
        </div>

        <form onSubmit={addTask} className="flex gap-3 mb-6">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Thêm công việc mới..."
            className="flex-1 px-5 py-4 rounded-2xl border bg-gray-50 focus:outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-5 rounded-2xl"
          >
            <PlusCircle size={26} />
          </button>
        </form>

        {/* Filter */}
        <div className="flex gap-2 mb-6 bg-gray-100 p-1.5 rounded-2xl">
          {["all", "active", "completed"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 py-2 rounded-xl text-sm font-semibold ${
                filter === f
                  ? "bg-white text-blue-600"
                  : "text-gray-500"
              }`}
            >
              {f === "all"
                ? "Tất cả"
                : f === "active"
                ? "Đang làm"
                : "Đã xong"}
            </button>
          ))}
        </div>

        {/* Task list */}
        <div className="overflow-y-auto flex-1">
          {filteredTasks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center py-12 text-gray-400"
            >
              <ClipboardList size={64} className="mb-4" />
              <p>Không có công việc nào!</p>
            </motion.div>
          ) : (
            <ul className="space-y-3">
              <AnimatePresence>
                {filteredTasks.map((task) => (
                  <motion.li
                    key={task.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={`flex items-center justify-between p-4 rounded-2xl border ${
                      task.completed
                        ? "bg-gray-50"
                        : "bg-white"
                    }`}
                  >
                    <div
                      className="flex items-center gap-4 flex-1 cursor-pointer"
                      onClick={() =>
                        toggleComplete(task.id)
                      }
                    >
                      {task.completed ? (
                        <CheckCircle2
                          className="text-green-500"
                          size={26}
                        />
                      ) : (
                        <Circle
                          className="text-gray-300"
                          size={26}
                        />
                      )}

                      <span
                        className={
                          task.completed
                            ? "line-through text-gray-400"
                            : "text-gray-700"
                        }
                      >
                        {task.text}
                      </span>
                    </div>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-red-500"
                    >
                      <Trash2 size={20} />
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}