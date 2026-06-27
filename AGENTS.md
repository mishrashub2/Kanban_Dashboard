# AGENTS.md

## Project Goal
Build a modern, responsive Kanban board web app that helps users manage tasks across columns such as Todo, In Progress, and Done.

## What the AI agent should implement
Create a simple but polished single-page application with the following features:

- A header with the app title and a button to add a new task/card
- Three or more columns:
  - Todo
  - In Progress
  - Done
- Each task/card should include:
  - title
  - description
  - priority
  - due date (optional)
- Ability to:
  - add a new card
  - edit an existing card
  - delete a card
  - drag and drop cards between columns
- Persistent storage using localStorage so tasks remain after page refresh
- Responsive design that works well on desktop and mobile
- Clean styling with a modern UI
- Basic validation for required fields

## Preferred implementation approach
If no framework is already present, prefer a simple stack:
- HTML
- CSS
- JavaScript

If a modern framework is already in use, continue with that stack consistently.

## Project structure
If starting from scratch, create:
- index.html
- styles.css
- app.js

## UI/UX expectations
- Keep the interface simple and intuitive
- Use clear visual differences between columns and priority levels
- Make buttons and interactions easy to understand
- Ensure the app is accessible and keyboard-friendly

## Important rules for the agent
- Do not overcomplicate the app
- Focus on core Kanban functionality first
- Keep the code organized and readable
- Use clean semantic HTML and reusable JavaScript functions
- Avoid unnecessary dependencies
- Make the app fully functional before adding advanced features

## Suggested prompt to give the AI agent
You can use this prompt directly:

"Build a Kanban board web application that allows users to create, edit, delete, and drag tasks between columns. The board should have columns for Todo, In Progress, and Done. Each task should have a title, description, and priority. The app should be responsive, visually clean, and save tasks in localStorage so they persist after refresh. Use HTML, CSS, and JavaScript unless a framework is already present. Create a simple single-page app with a modern UI and basic form validation."
