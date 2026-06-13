import './index.css'
import { useState, useEffect } from 'react';
import { DndContext } from '@dnd-kit/core';
import TaskForm from './components/tasks/TaskForm';
import TaskBoard from './components/tasks/TaskBoard';

export default function App() {

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    try {
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const addTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  const updateTaskStatus = (id, newStatus) => {
    setTasks((prev) => prev.map((task) =>
      task.id === id ? { ...task, status: newStatus }
        : task
    ));
  };

  const deleteTask = (id) => {
    setTasks((prev) => (
      prev.filter((task) => task.id !== id)
    ));
  };

  const editTask = (id, newTitle) => {
    setTasks((prev) => (
      prev.map((task) => (
        task.id === id
          ? { ...task, title: newTitle }
          : task
      ))
    ));
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const taskId = active.id;
    const newStatus = over.id;

    setTasks((prev) => (
      prev.map((task) => (
        task.id === taskId
          ? { ...task, status: newStatus }
          : task
      ))
    ));
  };

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return <>
    <div className='max-w-7xl mx-auto'>
      <h1 className='text-center text-blue-500 text-6xl m-5'>Task Manager</h1>
      <TaskForm addTask={addTask} />
      <DndContext onDragEnd={handleDragEnd}>
        <TaskBoard tasks={tasks} updateTaskStatus={updateTaskStatus} deleteTask={deleteTask} editTask={editTask} />
      </DndContext>
    </div>
  </>;
}
