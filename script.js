// script.js

// Select DOM elements
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const addTaskButton = document.getElementById('addTaskBtn');

// Load tasks from local storage
document.addEventListener('DOMContentLoaded', loadTasks);

// Add task event
addTaskButton.addEventListener('click', addTask);

// Function to load tasks from local storage
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => {
        createTaskElement(task.text, task.completed);
    });
}

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;
    createTaskElement(taskText, false);
    saveTaskToLocalStorage(taskText, false);
    taskInput.value = '';
}

// Function to create a task element
function createTaskElement(taskText, completed) {
    const li = document.createElement('li');
    li.className = 'task-item' + (completed ? ' completed' : '');

    // Check button
    const checkBtn = document.createElement('button');
    checkBtn.className = 'check-btn' + (completed ? ' checked' : '');
    checkBtn.setAttribute('aria-label', 'Mark as completed');
    checkBtn.innerHTML = `<span class="checkmark">&#10003;</span>`;
    checkBtn.addEventListener('click', function() {
        li.classList.toggle('completed');
        span.classList.toggle('completed');
        checkBtn.classList.toggle('checked');
        updateLocalStorage();
    });

    // Task text
    const span = document.createElement('span');
    span.textContent = taskText;
    span.className = 'task-text' + (completed ? ' completed' : '');

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.innerHTML = '&times;';
    deleteBtn.className = 'delete-btn';
    deleteBtn.setAttribute('aria-label', 'Delete task');
    deleteBtn.addEventListener('click', function() {
        li.remove();
        updateLocalStorage();
    });

    li.appendChild(checkBtn);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

// Save tasks to local storage
function saveTaskToLocalStorage(taskText, completed) {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push({ text: taskText, completed });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Update local storage
function updateLocalStorage() {
    const tasks = [];
    document.querySelectorAll('#taskList li').forEach(li => {
        const text = li.querySelector('span').textContent;
        const completed = li.classList.contains('completed');
        tasks.push({ text, completed });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ...existing code...