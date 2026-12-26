export const STORAGE_KEY = "weather-study-planner-tasks";

export function parseTasks(rawValue) {
  if (rawValue === null || rawValue === undefined || rawValue === "") return [];
  try {
    const parsed = JSON.parse(rawValue);
    if (!Array.isArray(parsed)) return [];
    // Accept only records with the fields this app needs.
    return parsed
      .filter(item =>
        item &&
        typeof item.id === "string" &&
        typeof item.text === "string" &&
        typeof item.completed === "boolean"
      )
      .map(item => ({ id: item.id, text: item.text, completed: item.completed }));
  } catch {
    return [];
  }
}

export function createTask(text, id) {
  const cleanText = String(text ?? "").trim();
  if (!cleanText) return null;
  return { id, text: cleanText, completed: false };
}

export function filterTasks(tasks, filter) {
  if (filter === "open") return tasks.filter(task => !task.completed);
  if (filter === "completed") return tasks.filter(task => task.completed);
  return tasks;
}
