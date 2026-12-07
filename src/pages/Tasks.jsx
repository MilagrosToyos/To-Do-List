import { useState } from 'react'
import { useTasks } from '../hooks/useTasks.js'
import TodayDate from '../components/TodayDate.jsx'
import TaskForm from '../components/TaskForm.jsx'
import TaskFilters from '../components/TaskFilters.jsx'
import { FILTERS } from '../filters.js'
import TaskList from '../components/TaskList.jsx'

export default function Tasks() {
  const { tasks, addTask, toggleTask, editTask, deleteTask, clearCompleted } = useTasks()
  const [filter, setFilter] = useState('all')

  const visibleTasks = tasks.filter(FILTERS[filter].matches)
  const left = tasks.filter((t) => !t.done).length
  const completed = tasks.length - left

  function handleAdd(text) {
    addTask(text)
    // Si estaba viendo "Completed", mostrar todo para que se vea la tarea nueva
    if (filter === 'completed') setFilter('all')
  }

  let emptyMessage = ''
  if (tasks.length === 0) emptyMessage = 'No tasks yet. Add your first one above!'
  else if (filter === 'active') emptyMessage = 'No active tasks. All done! 🎉'
  else emptyMessage = 'No completed tasks yet.'

  const countText = left === 0 ? 'All done! 🎉' : `${left} ${left === 1 ? 'task' : 'tasks'} left`

  return (
    <main className="site-main">
      <title>My tasks · To Do List</title>
      <section className="panel">
        <h1 className="panel__title">My tasks</h1>
        <TodayDate />

        <TaskForm onAdd={handleAdd} />
        <TaskFilters value={filter} onChange={setFilter} />

        <TaskList
          tasks={visibleTasks}
          onToggle={toggleTask}
          onEdit={editTask}
          onDelete={deleteTask}
        />

        {/* key={texto}: si el traductor de Chrome está activo, el elemento se
            vuelve a crear en vez de quedar mostrando la traducción vieja */}
        {visibleTasks.length === 0 && (
          <p className="empty-state" id="empty-state" key={emptyMessage}>
            {emptyMessage}
          </p>
        )}

        {tasks.length > 0 && (
          <div className="list-footer">
            <span id="task-count" key={countText}>
              {countText}
            </span>
            {completed > 0 && (
              <button className="link-btn" type="button" id="clear-completed" onClick={clearCompleted}>
                Clear completed
              </button>
            )}
          </div>
        )}
      </section>
    </main>
  )
}
