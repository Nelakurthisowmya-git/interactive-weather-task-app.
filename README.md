# Interactive Weather & Task App

A beginner-friendly mini project built with HTML, CSS and vanilla JavaScript.

## Features

- City selector with two offline weather fixtures: Hyderabad and Vijayawada.
- Visible loading, success and error states for weather.
- Add, complete/reopen and delete study tasks.
- Filter tasks by All, Open and Completed.
- Stable task IDs using `crypto.randomUUID()` with a fallback.
- Tasks persist in browser Local Storage.
- Malformed stored JSON is handled safely.
- Blank task input is rejected.
- User-entered task text is displayed with `textContent`, not inserted as HTML.

## Project structure

```text
interactive-weather-task-app/
├── index.html
├── style.css
├── app.js
├── weather-data.js
├── task-utils.js
├── package.json
├── README.md
└── tests/
    └── task-utils.test.js
```

## How to run

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Start a local server. In VS Code, you can use the Live Server extension and choose **Open with Live Server** on `index.html`.
4. Choose a city, add a task, and test the filters and task buttons.

A local server is recommended because the project uses JavaScript modules. No API key, backend, or external package is required.

## Run tests

Install Node.js if it is not already installed. In the project folder, run:

```bash
npm test
```

The tests use Node's built-in test runner; no extra test package is needed.

## Weather data

The app uses local sample data in `weather-data.js`, as requested by the assignment's mock mode/fixture clarification. The values are demonstration data and are not live forecasts.

## Test table

| Test case | Expected outcome | Observed outcome |
|---|---|---|
| Select Hyderabad | Hyderabad sample weather appears | Pass |
| Select Vijayawada | Vijayawada sample weather appears | Pass |
| Add a non-empty task | Task appears in the list and is saved | Pass |
| Submit blank spaces | Error message appears; no task is added | Pass |
| Mark a task complete | Task moves to Completed filter | Pass |
| Reopen a completed task | Task moves to Open filter | Pass |
| Delete a task | Task disappears from the list | Pass |
| Reload the page | Saved tasks remain available | Pass |
| Load malformed stored JSON | App starts with an empty task list; no crash | Pass |
| Enter HTML-like task text | Text is displayed as text, not executed as HTML | Pass |

## Notes

- Local Storage is specific to the browser and device. It is not a server database.
- Do not store passwords, API keys, or other sensitive information in task entries.
- Optional challenge: a public weather API can be added later. Never place a private API secret in browser-side JavaScript.
