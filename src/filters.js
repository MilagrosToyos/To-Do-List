// Los filtros de la lista: el texto del botón y qué tareas muestra cada uno
export const FILTERS = {
  all: { label: 'All', matches: () => true },
  active: { label: 'Active', matches: (task) => !task.done },
  completed: { label: 'Completed', matches: (task) => task.done },
}
