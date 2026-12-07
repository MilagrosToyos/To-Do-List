import { Link } from 'react-router'
import { useTasks } from '../hooks/useTasks.js'

export default function Home() {
  const { tasks } = useTasks()
  const pending = tasks.filter((t) => !t.done).length

  return (
    <main className="site-main site-main--center">
      <title>To Do List</title>
      <section className="panel hero">
        <h1 className="hero__title">What do you want to do today?</h1>
        <p className="hero__subtitle">Plan your day, one task at a time.</p>
        {pending > 0 && (
          <p className="hero__pending" id="pending-count">
            {`You have ${pending} pending ${pending === 1 ? 'task' : 'tasks'}.`}
          </p>
        )}
        <Link className="btn btn-mimi btn-lg" to="/tasks">
          Start your day!
        </Link>
      </section>
    </main>
  )
}
