import { useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus } from '@fortawesome/free-solid-svg-icons'

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState('')
  const inputRef = useRef(null)

  function handleSubmit(event) {
    event.preventDefault()
    const value = text.trim()
    setText('')
    inputRef.current.focus()
    if (value) onAdd(value)
  }

  return (
    <form className="task-form" id="task-form" onSubmit={handleSubmit} autoComplete="off">
      <label className="visually-hidden" htmlFor="task-input">
        New task
      </label>
      <input
        ref={inputRef}
        className="form-control form-control-lg"
        type="text"
        id="task-input"
        placeholder="Add a new task..."
        maxLength={200}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button className="btn btn-mimi btn-lg" type="submit" aria-label="Add task">
        <FontAwesomeIcon icon={faPlus} />
        <span>Add</span>
      </button>
    </form>
  )
}
