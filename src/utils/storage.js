const USER_KEY = "logmonitor_user";

export function saveUserToStorage(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getUserFromStorage() {
  const data = localStorage.getItem(USER_KEY);
  return data ? JSON.parse(data) : null;
}

export function clearUserStorage() {
  localStorage.removeItem(USER_KEY);
}
