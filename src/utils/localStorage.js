const STORAGE_KEY = "team-task-manager-state";

export function loadState() {
  try {
    const rawState = window.localStorage.getItem(STORAGE_KEY);

    if (!rawState) {
      return undefined;
    }

    return JSON.parse(rawState);
  } catch (error) {
    console.error("Failed to load app state", error);
    return undefined;
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Failed to save app state", error);
  }
}
