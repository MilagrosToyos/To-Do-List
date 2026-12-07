import { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendar } from '@fortawesome/free-regular-svg-icons'
import MiniCalendar from './MiniCalendar.jsx'

/* La fecha de hoy con el botón que abre el mini calendario */
export default function TodayDate() {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef(null)
  const toggleRef = useRef(null)

  // Se calcula una sola vez al cargar, no en cada render
  const [today] = useState(() =>
    new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
  )

  // Mientras está abierto: se cierra con un click afuera o con Escape
  useEffect(() => {
    if (!open) return

    function handleClick(event) {
      // composedPath sirve aunque el botón clickeado ya haya desaparecido (ej. "Back to today")
      if (!event.composedPath().includes(wrapperRef.current)) setOpen(false)
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current.focus()
      }
    }

    document.addEventListener('click', handleClick)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('click', handleClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  // También se cierra si el foco sale del calendario con Tab
  function handleBlur(event) {
    const next = event.relatedTarget
    if (next && !wrapperRef.current.contains(next)) setOpen(false)
  }

  return (
    <div className="panel__date" ref={wrapperRef} onBlur={handleBlur}>
      <p className="panel__subtitle" id="today-date">
        {today}
      </p>
      <button
        ref={toggleRef}
        className="icon-btn calendar-toggle"
        type="button"
        id="calendar-toggle"
        aria-label="Show calendar"
        title="Show calendar"
        aria-expanded={open}
        aria-controls="calendar"
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        <FontAwesomeIcon icon={faCalendar} />
      </button>

      {open && <MiniCalendar />}
    </div>
  )
}
