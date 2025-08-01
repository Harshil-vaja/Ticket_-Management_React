// use localstorage data function.
// returns: parsed JSON data if available, otherwise returns null
export const getFromLocalStorage = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

//save all data in localstorage function.
export const saveToLocalStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};