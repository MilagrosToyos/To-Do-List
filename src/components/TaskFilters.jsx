import { FILTERS } from '../filters.js'

export default function TaskFilters({ value, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Filter tasks">
      {Object.entries(FILTERS).map(([key, { label }]) => (
        <button
          key={key}
          className={`filters__btn${value === key ? ' is-active' : ''}`}
          type="button"
          data-filter={key}
          aria-pressed={value === key}
          onClick={() => onChange(key)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
