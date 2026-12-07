import { useEffect, useState } from 'react'

// Misma clave que la versión anterior, así no se pierden las tareas guardadas
const STORAGE_KEY = 'mimi-todo-tasks'

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

/* Hook con la lista de tareas y todo lo que se puede hacer con ella.
   Cada vez que la lista cambia, se guarda en el navegador. */
export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // Si el navegador no deja guardar (modo privado, etc.), la app sigue andando igual
    }
  }, [tasks])

  function addTask(text) {
    setTasks((prev) => [...prev, { id: createId(), text, done: false }])
  }

  function toggleTask(id) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function editTask(id, text) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)))
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  function clearCompleted() {
    setTasks((prev) => prev.filter((t) => !t.done))
  }

  return { tasks, addTask, toggleTask, editTask, deleteTask, clearCompleted }
}
