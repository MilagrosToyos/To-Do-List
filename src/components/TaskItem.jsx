import { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPen, faTrashCan } from '@fortawesome/free-solid-svg-icons'

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false)

  function handleSave(newText) {
    if (newText && newText !== task.text) onEdit(task.id, newText)
    setEditing(false)
  }

  return (
    <li className={`task-item${task.done ? ' is-done' : ''}${editing ? ' is-editing' : ''}`}>
      <input
        type="checkbox"
        className="task-item__check"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark as completed: ${task.text}`}
      />

      {editing ? (
        <TaskEditor initialText={task.text} onSave={handleSave} onCancel={() => setEditing(false)} />
      ) : (
        // translate="no": el traductor del navegador no toca lo que escribió el usuario
        <span
          className="task-item__text notranslate"
          translate="no"
          title="Double-click to edit"
          onDoubleClick={() => setEditing(true)}
        >
          {task.text}
        </span>
      )}

      {!editing && (
        <div className="task-item__actions">
          <button className="icon-btn" type="button" aria-label="Edit task" title="Edit task" onClick={() => setEditing(true)}>
            <FontAwesomeIcon icon={faPen} />
          </button>
          <button
            className="icon-btn icon-btn--danger"
            type="button"
            aria-label="Delete task"
            title="Delete task"
            onClick={() => onDelete(task.id)}
          >
            <FontAwesomeIcon icon={faTrashCan} />
          </button>
        </div>
      )}
    </li>
  )
}

/* Campo para editar en el lugar: Enter o salir del campo guarda, Escape cancela */
function TaskEditor({ initialText, onSave, onCancel }) {
  const [value, setValue] = useState(initialText)
  const inputRef = useRef(null)
  const finishedRef = useRef(false)

  useEffect(() => {
    inputRef.current.focus()
    inputRef.current.select()
  }, [])

  function finish(save) {
    if (finishedRef.current) return // evita guardar dos veces (Enter + blur)
    finishedRef.current = true
    if (save) onSave(value.trim())
    else onCancel()
  }

  function handleKeyDown(event) {
    if (event.nativeEvent.isComposing) return
    if (event.key === 'Enter') finish(true)
    if (event.key === 'Escape') finish(false)
  }

  return (
    <input
      ref={inputRef}
      className="form-control task-item__edit"
      type="text"
      value={value}
      maxLength={200}
      aria-label="Task text"
      onChange={(event) => setValue(event.target.value)}
      onKeyDown={handleKeyDown}
      onBlur={() => finish(true)}
    />
  )
}
