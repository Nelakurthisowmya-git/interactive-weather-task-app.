import { weatherFixtures } from "./weather-data.js";
import { STORAGE_KEY, parseTasks, createTask, filterTasks } from "./task-utils.js";

const $ = selector => document.querySelector(selector);
const citySelect = $("#city-select");
const weatherStatus = $("#weather-status");
const weatherCard = $("#weather-card");
const taskForm = $("#task-form");
const taskInput = $("#task-input");
const taskMessage = $("#task-message");
const taskList = $("#task-list");
const emptyMessage = $("#empty-message");

let currentFilter = "all";
let tasks = loadTasks();

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = parseTasks(raw);
    // If saved data is malformed, recover safely and replace it with a valid empty list.
    if (raw && parsed.length === 0) {
      try {
        const value = JSON.parse(raw);
        if (!Array.isArray(value) || value.length > 0) localStorage.setItem(STORAGE_KEY, "[]");
      } catch {
        localStorage.setItem(STORAGE_KEY, "[]");
      }
    }
    return parsed;
  } catch {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    taskMessage.textContent = "Task list saved in this browser.";
    taskMessage.classList.remove("error");
  } catch {
    taskMessage.textContent = "Could not save tasks. Check your browser storage settings.";
    taskMessage.classList.add("error");
  }
}

function showWeather(cityKey) {
  weatherCard.hidden = true;
  weatherStatus.textContent = "Loading weather...";
  weatherStatus.classList.remove("error");

  // Small delay makes the loading state visible during the demonstration.
  window.setTimeout(() => {
    const weather = weatherFixtures[cityKey];
    if (!weather) {
      weatherStatus.textContent = "Weather data is not available for this city.";
      weatherStatus.classList.add("error");
      return;
    }
    $("#weather-city").textContent = weather.city;
    $("#weather-description").textContent = weather.description;
    $("#weather-temperature").textContent = weather.temperature;
    $("#weather-humidity").textContent = weather.humidity;
    $("#weather-wind").textContent = weather.wind;
    weatherStatus.textContent = "Weather loaded successfully (sample data).";
    weatherCard.hidden = false;
  }, 350);
}

function renderTasks() {
  taskList.replaceChildren();
  const visibleTasks = filterTasks(tasks, currentFilter);
  emptyMessage.hidden = visibleTasks.length > 0;

  for (const task of visibleTasks) {
    const item = document.createElement("li");
    item.className = "task-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.text} as ${task.completed ? "open" : "completed"}`);
    checkbox.addEventListener("change", () => {
      tasks = tasks.map(existing =>
        existing.id === task.id ? { ...existing, completed: checkbox.checked } : existing
      );
      saveTasks();
      renderTasks();
    });

    const text = document.createElement("span");
    text.className = task.completed ? "task-text done" : "task-text";
    // textContent safely displays user input; it does not interpret HTML.
    text.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${task.text}`);
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter(existing => existing.id !== task.id);
      saveTasks();
      renderTasks();
    });

    item.append(checkbox, text, deleteButton);
    taskList.append(item);
  }
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const task = createTask(taskInput.value, globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`);
  if (!task) {
    taskMessage.textContent = "Please enter a task. Blank input is not allowed.";
    taskMessage.classList.add("error");
    taskInput.focus();
    return;
  }
  tasks.push(task);
  taskInput.value = "";
  saveTasks();
  renderTasks();
  taskInput.focus();
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach(filterButton => {
      const active = filterButton === button;
      filterButton.classList.toggle("active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    renderTasks();
  });
});

citySelect.addEventListener("change", () => showWeather(citySelect.value));

showWeather(citySelect.value);
renderTasks();
