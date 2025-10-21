The Todo App is a simple yet powerful web application designed to help users manage daily tasks efficiently. Built using HTML, CSS, and JavaScript, it provides a clean, intuitive, and responsive interface for creating, editing, and organizing todos. This project demonstrates core front-end development concepts, including DOM manipulation, event handling, local storage integration, and responsive UI design.

Key Features

✅ Add New Tasks
Users can easily add tasks through an input field. Each task is displayed instantly without reloading the page.

✏️ Edit and Update Tasks
Tasks can be edited directly in the list, allowing users to make quick adjustments without deleting and recreating items.

🗑️ Delete Tasks
Each task includes a delete button for instant removal.

✔️ Mark as Completed
Tasks can be marked as completed, visually distinguishing finished items from pending ones.

💾 Persistent Storage (Local Storage)
All tasks are saved in the browser’s local storage, ensuring that the user’s data persists even after refreshing or closing the browser.

📱 Responsive Design
The app layout adjusts seamlessly across different devices — from desktop screens to mobile phones.

🎨 Sleek and Minimal UI
A visually appealing interface using modern CSS styling (including hover effects, transitions, and soft shadows) provides a pleasant user experience.

Technologies Used
Technology Purpose
HTML5 Provides the structural layout of the app, including task input, list container, and buttons.
CSS3 Handles the styling, layout responsiveness, and user interface design.
JavaScript (ES6) Implements the app’s logic, including CRUD operations, DOM manipulation, and local storage handling.
Project Structure
Todo-App/
│
├── index.html # Main HTML structure
├── style.css # Stylesheet for UI design and responsiveness
└── script.js # JavaScript logic for functionality

Core Functionalities (JavaScript Logic)

Task Creation:

Captures user input from a text field.

Appends a new task element to the DOM dynamically.

Task Deletion:

Removes the selected task from both the DOM and local storage.

Mark as Completed:

Toggles a CSS class to visually mark completed tasks.

Local Storage Management:

Saves and retrieves tasks from local storage using JSON serialization.

Loads saved tasks automatically when the app is reopened.

Learning Outcomes

This project showcases proficiency in:

DOM traversal and manipulation.

Event-driven programming.

Working with browser storage (localStorage API).

Responsive design using flexbox and media queries.

Clean code organization and modular JavaScript practices.

Future Enhancements

🕒 Add due dates and task prioritization.

🔍 Implement search and filter functionality.

🌙 Add light/dark theme toggle.

☁️ Enable cloud sync using an API or backend integration.
