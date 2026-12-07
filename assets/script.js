/* ==========================================================
   To Do List — Mimit productions
   Un solo script para las dos páginas: cada parte se fija
   si su HTML existe antes de hacer algo.
   ========================================================== */

const STORAGE_KEY = "mimi-todo-tasks";

/* ---------- Guardado en el navegador (localStorage) ---------- */

function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

function saveTasks(tasks) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
        // Si el navegador no deja guardar (modo privado, etc.), la app sigue andando igual.
    }
}

function createId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function pluralize(count, word) {
    return count + " " + word + (count === 1 ? "" : "s");
}

/* ---------- Página de inicio (index.html) ---------- */

function initHomePage() {
    const pendingEl = document.getElementById("pending-count");
    if (!pendingEl) return;

    const pending = loadTasks().filter(function (task) { return !task.done; }).length;
    if (pending > 0) {
        pendingEl.textContent = "You have " + pluralize(pending, "pending task") + ".";
        pendingEl.hidden = false;
    }
}

/* ---------- Página de tareas (pageTask.html) ---------- */

function initTasksPage() {
    const form = document.getElementById("task-form");
    if (!form) return;

    const input = document.getElementById("task-input");
    const list = document.getElementById("task-list");
    const emptyState = document.getElementById("empty-state");
    const listFooter = document.getElementById("list-footer");
    const countEl = document.getElementById("task-count");
    const clearBtn = document.getElementById("clear-completed");
    const filterBtns = document.querySelectorAll("[data-filter]");
    const dateEl = document.getElementById("today-date");

    let tasks = loadTasks();
    let currentFilter = "all";

    dateEl.textContent = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
    });

    function update() {
        saveTasks(tasks);
        render();
    }

    function visibleTasks() {
        if (currentFilter === "active") return tasks.filter(function (t) { return !t.done; });
        if (currentFilter === "completed") return tasks.filter(function (t) { return t.done; });
        return tasks;
    }

    function render() {
        list.innerHTML = "";
        visibleTasks().forEach(function (task) {
            list.appendChild(createTaskItem(task));
        });

        // Mensaje cuando no hay nada para mostrar
        const shown = list.children.length;
        if (shown === 0) {
            if (tasks.length === 0) emptyState.textContent = "No tasks yet. Add your first one above!";
            else if (currentFilter === "active") emptyState.textContent = "No active tasks. All done! 🎉";
            else emptyState.textContent = "No completed tasks yet.";
        }
        emptyState.hidden = shown > 0;

        // Contador y botón "Clear completed"
        const left = tasks.filter(function (t) { return !t.done; }).length;
        const completed = tasks.length - left;
        countEl.textContent = left === 0 ? "All done! 🎉" : pluralize(left, "task") + " left";
        clearBtn.hidden = completed === 0;
        listFooter.hidden = tasks.length === 0;
    }

    function createTaskItem(task) {
        const li = document.createElement("li");
        li.className = "task-item" + (task.done ? " is-done" : "");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "form-check-input task-item__check";
        checkbox.checked = task.done;
        checkbox.setAttribute("aria-label", "Mark as completed: " + task.text);
        checkbox.addEventListener("change", function () {
            task.done = checkbox.checked;
            update();
        });

        const text = document.createElement("span");
        // "notranslate" + translate="no": el traductor del navegador no toca lo que escribió el usuario
        text.className = "task-item__text notranslate";
        text.setAttribute("translate", "no");
        text.textContent = task.text;
        text.title = "Double-click to edit";
        text.addEventListener("dblclick", function () {
            startEditing(li, task);
        });

        const actions = document.createElement("div");
        actions.className = "task-item__actions";
        actions.appendChild(createIconButton("fa-pen", "Edit task", function () {
            startEditing(li, task);
        }));
        actions.appendChild(createIconButton("fa-trash-can", "Delete task", function () {
            tasks = tasks.filter(function (t) { return t.id !== task.id; });
            update();
        }, "icon-btn--danger"));

        li.append(checkbox, text, actions);
        return li;
    }

    function createIconButton(icon, label, onClick, extraClass) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "icon-btn" + (extraClass ? " " + extraClass : "");
        button.setAttribute("aria-label", label);
        button.title = label;
        button.innerHTML = '<i class="fa-solid ' + icon + '" aria-hidden="true"></i>';
        button.addEventListener("click", onClick);
        return button;
    }

    /* Edición en el lugar: el texto se convierte en un input.
       Enter o salir del campo guarda, Escape cancela. */
    function startEditing(li, task) {
        const textEl = li.querySelector(".task-item__text");
        if (!textEl) return;

        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.className = "form-control task-item__edit";
        editInput.value = task.text;
        editInput.maxLength = 200;
        editInput.setAttribute("aria-label", "Edit task");

        let finished = false;
        function finish(save) {
            if (finished) return;
            finished = true;
            const newText = editInput.value.trim();
            if (save && newText) task.text = newText;
            update();
        }

        editInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") finish(true);
            if (event.key === "Escape") finish(false);
        });
        editInput.addEventListener("blur", function () { finish(true); });

        li.classList.add("is-editing");
        textEl.replaceWith(editInput);
        editInput.focus();
        editInput.select();
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const text = input.value.trim();
        input.value = "";
        input.focus();
        if (!text) return;

        tasks.push({ id: createId(), text: text, done: false });

        // Si estaba filtrando "Completed", mostrar todo para que se vea la tarea nueva
        if (currentFilter === "completed") setFilter("all");
        update();
    });

    function setFilter(filter) {
        currentFilter = filter;
        filterBtns.forEach(function (btn) {
            const active = btn.dataset.filter === filter;
            btn.classList.toggle("is-active", active);
            btn.setAttribute("aria-pressed", active);
        });
    }

    filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            setFilter(btn.dataset.filter);
            render();
        });
    });

    clearBtn.addEventListener("click", function () {
        tasks = tasks.filter(function (t) { return !t.done; });
        update();
    });

    render();
}

/* ---------- Mini calendario (solo para consultar) ---------- */

const WEEK_STARTS_ON = 0; // 0 = la semana empieza en domingo, 1 = en lunes

function initCalendar() {
    const toggle = document.getElementById("calendar-toggle");
    const popover = document.getElementById("calendar");
    if (!toggle || !popover) return;

    const titleEl = document.getElementById("calendar-title");
    const weekdaysRow = document.getElementById("calendar-weekdays");
    const daysBody = document.getElementById("calendar-days");
    const prevBtn = document.getElementById("calendar-prev");
    const nextBtn = document.getElementById("calendar-next");
    const todayBtn = document.getElementById("calendar-today");

    let viewYear;
    let viewMonth;

    // Encabezado con los días de la semana (Su, Mo, Tu...). El 1/1/2023 fue domingo.
    for (let i = 0; i < 7; i++) {
        const day = new Date(2023, 0, 1 + ((i + WEEK_STARTS_ON) % 7));
        const th = document.createElement("th");
        th.scope = "col";
        th.abbr = day.toLocaleDateString("en-US", { weekday: "long" });
        th.textContent = day.toLocaleDateString("en-US", { weekday: "short" }).slice(0, 2);
        weekdaysRow.appendChild(th);
    }

    function isSameDay(a, b) {
        return a.getFullYear() === b.getFullYear() &&
            a.getMonth() === b.getMonth() &&
            a.getDate() === b.getDate();
    }

    function showMonth(year, month) {
        // new Date se encarga de pasar de diciembre a enero (y al revés)
        const first = new Date(year, month, 1);
        viewYear = first.getFullYear();
        viewMonth = first.getMonth();
        render();
    }

    function render() {
        const today = new Date();
        const first = new Date(viewYear, viewMonth, 1);
        titleEl.textContent = first.toLocaleDateString("en-US", { month: "long", year: "numeric" });

        // Siempre 6 semanas, así el calendario no cambia de alto entre meses
        const offset = (first.getDay() - WEEK_STARTS_ON + 7) % 7;
        daysBody.innerHTML = "";
        for (let week = 0; week < 6; week++) {
            const row = document.createElement("tr");
            for (let weekday = 0; weekday < 7; weekday++) {
                const date = new Date(viewYear, viewMonth, 1 - offset + week * 7 + weekday);
                const cell = document.createElement("td");
                const day = document.createElement("span");
                day.className = "calendar__day";
                day.textContent = date.getDate();
                if (date.getMonth() !== viewMonth) day.classList.add("is-outside");
                if (isSameDay(date, today)) {
                    day.classList.add("is-today");
                    cell.setAttribute("aria-current", "date");
                }
                cell.appendChild(day);
                row.appendChild(cell);
            }
            daysBody.appendChild(row);
        }

        todayBtn.hidden = viewYear === today.getFullYear() && viewMonth === today.getMonth();
    }

    function open() {
        const today = new Date();
        showMonth(today.getFullYear(), today.getMonth());
        popover.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
        popover.focus();
        document.addEventListener("click", onDocumentClick);
        document.addEventListener("keydown", onKeydown);
    }

    function close(returnFocus) {
        popover.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        document.removeEventListener("click", onDocumentClick);
        document.removeEventListener("keydown", onKeydown);
        if (returnFocus) toggle.focus();
    }

    // Se cierra al hacer click afuera, con Escape o al salir con Tab
    function onDocumentClick(event) {
        const path = event.composedPath();
        if (!path.includes(popover) && !path.includes(toggle)) close(false);
    }

    function onKeydown(event) {
        if (event.key === "Escape") close(true);
    }

    popover.addEventListener("focusout", function (event) {
        const next = event.relatedTarget;
        if (next && !popover.contains(next) && next !== toggle) close(false);
    });

    toggle.addEventListener("click", function () {
        if (popover.hidden) open();
        else close(false);
    });

    prevBtn.addEventListener("click", function () { showMonth(viewYear, viewMonth - 1); });
    nextBtn.addEventListener("click", function () { showMonth(viewYear, viewMonth + 1); });
    todayBtn.addEventListener("click", function () {
        const today = new Date();
        showMonth(today.getFullYear(), today.getMonth());
        popover.focus();
    });
}

/* ---------- Año del footer (se actualiza solo) ---------- */

function initFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

initHomePage();
initTasksPage();
initCalendar();
initFooterYear();
