import { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'

const WEEK_STARTS_ON = 0 // 0 = la semana empieza en domingo, 1 = en lunes
const LOCALE = 'en-US'

// Encabezado con los días de la semana (Su, Mo, Tu...). El 1/1/2023 fue domingo.
const WEEKDAYS = Array.from({ length: 7 }, (_, i) => {
  const day = new Date(2023, 0, 1 + ((i + WEEK_STARTS_ON) % 7))
  return {
    short: day.toLocaleDateString(LOCALE, { weekday: 'short' }).slice(0, 2),
    long: day.toLocaleDateString(LOCALE, { weekday: 'long' }),
  }
})

function monthOf(date) {
  return { year: date.getFullYear(), month: date.getMonth() }
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

// Siempre 6 semanas (42 días), así el calendario no cambia de alto entre meses
function getWeeks(year, month) {
  const offset = (new Date(year, month, 1).getDay() - WEEK_STARTS_ON + 7) % 7
  const weeks = []
  for (let week = 0; week < 6; week++) {
    const days = []
    for (let weekday = 0; weekday < 7; weekday++) {
      days.push(new Date(year, month, 1 - offset + week * 7 + weekday))
    }
    weeks.push(days)
  }
  return weeks
}

/* Mini calendario solo para consultar: los días no hacen nada al clickearlos */
export default function MiniCalendar() {
  const [today] = useState(() => new Date())
  const [view, setView] = useState(() => monthOf(today))
  const popoverRef = useRef(null)

  useEffect(() => {
    popoverRef.current.focus()
  }, [])

  const isCurrentMonth = view.year === today.getFullYear() && view.month === today.getMonth()
  const title = new Date(view.year, view.month, 1).toLocaleDateString(LOCALE, {
    month: 'long',
    year: 'numeric',
  })

  // new Date se encarga de pasar de diciembre a enero (y al revés)
  function changeMonth(delta) {
    setView((current) => monthOf(new Date(current.year, current.month + delta, 1)))
  }

  function goToToday() {
    setView(monthOf(today))
    popoverRef.current.focus()
  }

  return (
    <div className="calendar" id="calendar" role="dialog" aria-label="Calendar" tabIndex={-1} ref={popoverRef}>
      <div className="calendar__header">
        <button className="icon-btn" type="button" id="calendar-prev" aria-label="Previous month" title="Previous month" onClick={() => changeMonth(-1)}>
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        <span className="calendar__title" id="calendar-title" aria-live="polite">
          {/* key={title}: se vuelve a crear al cambiar de mes (por el traductor de Chrome) */}
          <span key={title}>{title}</span>
        </span>
        <button className="icon-btn" type="button" id="calendar-next" aria-label="Next month" title="Next month" onClick={() => changeMonth(1)}>
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>

      <table className="calendar__grid">
        <thead>
          <tr id="calendar-weekdays">
            {WEEKDAYS.map((day) => (
              <th key={day.long} scope="col" abbr={day.long}>
                {day.short}
              </th>
            ))}
          </tr>
        </thead>
        <tbody id="calendar-days">
          {getWeeks(view.year, view.month).map((days, week) => (
            <tr key={week}>
              {days.map((date) => {
                const isToday = isSameDay(date, today)
                const classes = ['calendar__day']
                if (date.getMonth() !== view.month) classes.push('is-outside')
                if (isToday) classes.push('is-today')
                return (
                  <td key={date.toDateString()} aria-current={isToday ? 'date' : undefined}>
                    <span className={classes.join(' ')}>{date.getDate()}</span>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {!isCurrentMonth && (
        <button className="link-btn calendar__today" type="button" id="calendar-today" onClick={goToToday}>
          Back to today
        </button>
      )}
    </div>
  )
}
