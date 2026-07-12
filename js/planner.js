/* ================================================================
   planner.js — Academic Planner
   COS 106 | Juliana Okoronkwo | 2025/B/DSC/0197

   HOW THIS FILE WORKS (read this before the code):
   --------------------------------------------------
   All tasks live in one array called `tasks`.
   Every time a task is added, toggled, or deleted, that array
   changes, and then renderTasks() completely rebuilds the visible
   list from the array.

   This "single source of truth + re-render" pattern means the UI
   is always an accurate reflection of the data — we never try to
   manually show/hide individual DOM nodes after the fact.

   Key concepts demonstrated:
     - Arrays (storing and modifying a list of objects)
     - Functions (each operation is its own named function)
     - DOM manipulation (createElement, appendChild, innerHTML, etc.)
     - Event listeners (click, submit, input)
     - Validation (checking for empty/whitespace input)
     - Unique IDs (Date.now() gives a reliable unique number)
================================================================ */


/* ----------------------------------------------------------------
   1. THE DATA — tasks array
   ----------------------------------------------------------------
   Each task is a plain JavaScript object with three properties:
     - id:   a unique number (we use Date.now() when creating it)
     - text: the task description the user typed
     - done: a boolean — false means pending, true means complete
   ---------------------------------------------------------------- */
var tasks = [
  /* Pre-loaded example tasks so the planner looks useful on first load.
     A real user would delete these and add their own. */
  { id: 1, text: 'Complete COS 106 portfolio project', done: false },
  { id: 2, text: 'Read STA 101 Chapter 4: Probability', done: false },
  { id: 3, text: 'Watch Python tutorial on list comprehensions', done: true  }
];

/* The currently active filter: 'all' | 'active' | 'completed'
   Changed by clicking the filter tab buttons. */
var activeFilter = 'all';


/* ----------------------------------------------------------------
   2. GRAB DOM ELEMENTS
   ----------------------------------------------------------------
   We look these up once at startup and store them in variables
   so we don't have to call getElementById() over and over. */
var form        = document.getElementById('add-task-form');
var taskInput   = document.getElementById('task-input');
var inputError  = document.getElementById('task-input-error');
var taskList    = document.getElementById('task-list');
var counter     = document.getElementById('task-counter');
var emptyState  = document.getElementById('empty-state');
var emptyMsg    = document.getElementById('empty-state-message');
var btnClearAll = document.getElementById('btn-clear-all');
var filterBtns  = document.querySelectorAll('.filter-tab');


/* ================================================================
   3. CORE FUNCTIONS
   ================================================================ */

/* ----------------------------------------------------------------
   addTask()
   ----------------------------------------------------------------
   Called when the form is submitted (Enter key or button click).

   Steps:
     1. Read the input value and strip leading/trailing whitespace.
     2. Validate — if empty, show an error message and stop.
     3. Create a new task object with a unique id.
     4. Push it into the tasks array.
     5. Clear the input field.
     6. Hide any previous error message.
     7. Re-render the list.
   ---------------------------------------------------------------- */
function addTask() {
  /* .trim() removes spaces at the start and end of the string.
     Without it, a user could submit "   " (just spaces) and
     it would look like a real task. */
  var text = taskInput.value.trim();

  /* VALIDATION — if text is empty after trimming, show error and stop.
     We set the error paragraph's text and make it visible.
     The 'return' exits the function early so no task is added. */
  if (text === '') {
    inputError.textContent = 'Please enter a task before clicking Add.';
    taskInput.focus();   /* put the cursor back in the input */
    return;              /* stop here — do NOT add a blank task */
  }

  /* Clear any previous error message — the input is valid now */
  inputError.textContent = '';

  /* Build the new task object.
     Date.now() returns the current timestamp in milliseconds —
     it's a simple way to get a unique number for the id. */
  var newTask = {
    id:   Date.now(),
    text: text,
    done: false        /* all new tasks start as not-done */
  };

  /* Add the new task object to the END of the tasks array */
  tasks.push(newTask);

  /* Clear the input field so the user can type the next task */
  taskInput.value = '';

  /* Re-draw the task list to include the new item */
  renderTasks();
}


/* ----------------------------------------------------------------
   toggleTask(id)
   ----------------------------------------------------------------
   Flips the `done` property of one task between true and false.
   Called when the user clicks the checkbox or the task text.

   We receive the task's `id` as a parameter so we know WHICH
   task in the array to modify.
   ---------------------------------------------------------------- */
function toggleTask(id) {
  /* Loop through every task in the array */
  for (var i = 0; i < tasks.length; i++) {

    /* When we find the task whose id matches the one passed in... */
    if (tasks[i].id === id) {

      /* ...flip its done status: if true, make false; if false, make true.
         The ! (NOT) operator does this in one step. */
      tasks[i].done = !tasks[i].done;

      break; /* Stop looping — we found and updated the right task */
    }
  }

  /* Re-draw so the visual style (strikethrough/faded) updates */
  renderTasks();
}


/* ----------------------------------------------------------------
   deleteTask(id)
   ----------------------------------------------------------------
   Removes one task from the array permanently.
   Called when the user clicks the delete (×) button on a task.
   ---------------------------------------------------------------- */
function deleteTask(id) {
  /* Array .filter() returns a NEW array that contains only the
     tasks whose id does NOT match the one we want to remove.
     The task with the matching id is simply left out. */
  tasks = tasks.filter(function(task) {
    return task.id !== id;   /* keep this task? yes if id doesn't match */
  });

  /* Re-draw without the deleted task */
  renderTasks();
}


/* ----------------------------------------------------------------
   clearCompleted()
   ----------------------------------------------------------------
   Removes all tasks where done === true in one go.
   Called by the "Clear completed" button.
   ---------------------------------------------------------------- */
function clearCompleted() {
  tasks = tasks.filter(function(task) {
    return task.done === false;   /* keep only pending tasks */
  });
  renderTasks();
}


/* ----------------------------------------------------------------
   getFilteredTasks()
   ----------------------------------------------------------------
   Returns a subset of the tasks array based on activeFilter.
   Does NOT modify the original array — just returns a view of it.
   ---------------------------------------------------------------- */
function getFilteredTasks() {
  if (activeFilter === 'active') {
    /* Only tasks that are not yet done */
    return tasks.filter(function(task) { return task.done === false; });
  }
  if (activeFilter === 'completed') {
    /* Only tasks that are done */
    return tasks.filter(function(task) { return task.done === true; });
  }
  /* Default 'all' — return the full array unchanged */
  return tasks;
}


/* ----------------------------------------------------------------
   updateCounter()
   ----------------------------------------------------------------
   Counts how many tasks are NOT done and updates the counter text.
   Always counts from the full tasks array (not the filtered view)
   so the number doesn't change when you switch filters.
   ---------------------------------------------------------------- */
function updateCounter() {
  /* .filter() to get only pending tasks, then check the array length */
  var remaining = tasks.filter(function(task) {
    return task.done === false;
  }).length;

  /* Pluralise correctly: "1 remaining" vs "3 remaining" */
  counter.textContent = remaining + (remaining === 1 ? ' task remaining' : ' tasks remaining');
}


/* ----------------------------------------------------------------
   renderTasks()
   ----------------------------------------------------------------
   This is the most important function in the file.

   It:
     1. Gets the filtered list of tasks.
     2. Clears the current task list element completely.
     3. Loops through the filtered tasks and builds a new <li>
        for each one, then appends it to the list.
     4. Shows or hides the empty state message.
     5. Updates the counter.

   Every change to the data (add/toggle/delete) ends with
   a call to renderTasks(), so the UI is always up to date.
   ---------------------------------------------------------------- */
function renderTasks() {
  var filtered = getFilteredTasks();

  /* --- Clear the existing list ---
     Setting innerHTML to '' removes all child elements at once.
     This is simpler than removing nodes one by one. */
  taskList.innerHTML = '';

  /* --- Show or hide empty state --- */
  if (filtered.length === 0) {
    /* No tasks to show — display the empty state message */
    emptyState.hidden    = false;
    emptyState.setAttribute('aria-hidden', 'false');

    /* Customise the message based on which filter is active */
    if (activeFilter === 'active') {
      emptyMsg.textContent = 'No pending tasks. Everything is done!';
    } else if (activeFilter === 'completed') {
      emptyMsg.textContent = 'No completed tasks yet.';
    } else {
      emptyMsg.textContent = 'No tasks yet. Add one above to get started.';
    }
  } else {
    /* There are tasks to show — hide the empty state */
    emptyState.hidden    = true;
    emptyState.setAttribute('aria-hidden', 'true');
  }

  /* --- Build a <li> for each task and append it to the list ---

     We loop through the filtered tasks array.
     For each task we:
       a) Create a new <li> element
       b) Give it the right CSS classes
       c) Build its inner HTML with a toggle button, the text, and a delete button
       d) Attach event listeners to the buttons
       e) Append the <li> to the <ul>
  */
  for (var i = 0; i < filtered.length; i++) {

    /* Capture the current task in a variable.
       We use a separate variable here to avoid issues inside
       the event listener closures below. */
    var task = filtered[i];

    /* a) Create the list item element */
    var li = document.createElement('li');

    /* b) Add CSS classes.
         Always gets 'task-item'. If done, also gets 'task-item--done'
         which triggers the strikethrough/faded style in CSS. */
    li.className = 'task-item' + (task.done ? ' task-item--done' : '');

    /* Set a data attribute so we can identify this element if needed */
    li.setAttribute('data-id', task.id);

    /* c) Build the inner HTML.
         - A toggle button (acts as a visual checkbox)
         - The task text in a <span>
         - A delete button
         We use backtick template literals for readable multi-line HTML strings. */
    li.innerHTML =
      '<button class="task-toggle" aria-label="' +
        (task.done ? 'Mark as pending: ' : 'Mark as done: ') +
        task.text + '" aria-pressed="' + task.done + '">' +
        (task.done ? '&#10003;' : '') + /* ✓ checkmark icon if done */
      '</button>' +
      '<span class="task-text">' + escapeHtml(task.text) + '</span>' +
      '<button class="task-delete" aria-label="Delete task: ' + task.text + '">' +
        '&times;' + /* × symbol */
      '</button>';

    /* d) Attach event listeners.
         We need to use closures carefully here — the event listener
         functions must capture THIS task's id, not whatever `i` ends
         up being after the loop finishes. We do that by using the
         local `task` variable (not `i`) inside the listener. */
    var toggleBtn = li.querySelector('.task-toggle');
    var deleteBtn = li.querySelector('.task-delete');

    /* When the toggle button is clicked, call toggleTask with this task's id */
    toggleBtn.addEventListener('click', (function(taskId) {
      return function() {
        toggleTask(taskId);
      };
    })(task.id));   /* IIFE — immediately invoke to lock in the current id */

    /* When the delete button is clicked, call deleteTask with this task's id */
    deleteBtn.addEventListener('click', (function(taskId) {
      return function() {
        deleteTask(taskId);
      };
    })(task.id));

    /* e) Add the finished <li> to the <ul> */
    taskList.appendChild(li);
  }

  /* Update the "X tasks remaining" counter every time we re-render */
  updateCounter();
}


/* ----------------------------------------------------------------
   escapeHtml(text)
   ----------------------------------------------------------------
   A simple safety function. It converts characters that have
   special meaning in HTML (<, >, &, ", ') into their safe
   HTML entity equivalents.

   This prevents a user from typing something like:
     <script>alert('hacked')</script>
   and having it actually execute as HTML.

   (For a real backend application you'd use a library for this,
   but for a client-side demo this is sufficient.)
   ---------------------------------------------------------------- */
function escapeHtml(text) {
  return text
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;')
    .replace(/'/g,  '&#039;');
}


/* ================================================================
   4. EVENT LISTENERS
   ================================================================
   Connect the user's actions (clicking, typing) to our functions.
================================================================ */

/* --- Form submit (Add Task button OR pressing Enter) ---
   We listen on the FORM, not just the button, so pressing
   Enter inside the input field also triggers addTask(). */
form.addEventListener('submit', function(event) {
  /* Prevent the default browser behaviour (page reload) */
  event.preventDefault();
  addTask();
});

/* --- Clear completed button --- */
btnClearAll.addEventListener('click', function() {
  clearCompleted();
});

/* --- Filter tab buttons ---
   We loop through all filter buttons and attach a click listener.
   When clicked, we update activeFilter and re-render. */
filterBtns.forEach(function(btn) {
  btn.addEventListener('click', function() {
    /* Read which filter this button represents from its data-filter attribute */
    activeFilter = btn.getAttribute('data-filter');

    /* Update the visual "active" state: remove from all, add to the clicked one.
       Also update aria-pressed for accessibility. */
    filterBtns.forEach(function(b) {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');

    /* Re-render with the new filter applied */
    renderTasks();
  });
});

/* --- Clear error on input ---
   If the user starts typing after seeing the error message,
   hide it immediately so it doesn't linger unnecessarily. */
taskInput.addEventListener('input', function() {
  if (inputError.textContent !== '') {
    inputError.textContent = '';
  }
});


/* ================================================================
   5. INITIAL RENDER
   ================================================================
   Run renderTasks() once when the page loads so the pre-loaded
   example tasks (defined in the tasks array at the top) appear
   immediately without the user having to do anything.
================================================================ */
renderTasks();
