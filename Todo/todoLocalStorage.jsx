
const todoKey = "reactTodo";

export const getLocalStorageTodoData = () => {
    const rawTodo = localStorage.getItem(todoKey);
    if (!rawTodo) return [];
    return JSON.parse(rawTodo);
}


//todo Add data to local storage
export const setLocalStorageTodoData = (task) => {
    return localStorage.setItem(todoKey,JSON.stringify(task));
}