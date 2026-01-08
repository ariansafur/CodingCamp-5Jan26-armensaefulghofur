// Temporary Storage for Todo Items
let todos = [];
// Temporary storage for filter
const todoFilter = document.getElementById('filter-date');
// Function to Add Todo Item
function addTodo() {
    // Getting todo and date
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');
    // Error checing
    if (todoInput.value === '' || todoDate.value === '') {
        alert('Please fill in both the todo item and the date.');
    } else {
        // Declare object for todo
        const newTodo = {
            task: todoInput.value,
            date: todoDate.value
        };

        // Add the new todo to the todos array
        todos.push(newTodo);
        // Render todo item to list of todo
        renderTodos();

        // Clear input fields
        todoInput.value = '';
        todoDate.value = '';
    }
}

// Function to render todo items to the DOM
function renderTodos() {
    const todoList = document.getElementById('todo-list');

    // Clear existing list
    todoList.innerHTML = '';

    // Render each todo item
    todos.forEach((todo, _) => {
        todoList.innerHTML += `
        <li>
            <p class="text-2xl">${todo.task} <span class="text-sm text-gray-500">(${todo.date})</span></p>
            <hr />
        </li>`;
    });
}

// Function to Remove All Todo Items
function removeAllTodo() {
    todos = [];

    // Re-Render the empty list
    renderTodos();
    // Restore todo list
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML += '<li>No todos available</li>';
}

// Function to Filter Todo Items
function filterTodo() { 
    // Error checking
    if (todoFilter.value === '') {
        alert('Please fill the date to filter.');
    } else {
        // Filtering todo by date
        let filteredTodo = todos.filter(todo => todo.date === todoFilter.value);
        const todoList = document.getElementById('todo-list');

        // Clear existing list
        todoList.innerHTML = '';

        // Render each filtered todo item
        filteredTodo.forEach((todo, _) => {
            todoList.innerHTML += `
        <li>
            <p class="text-2xl">${todo.task} <span class="text-sm text-gray-500">(${todo.date})</span></p>
            <hr />
        </li>`;
        });
    }
}
// Function for removing filter
function removeFilterTodo(){
    // Render list
    renderTodos();
    // Clearing filter input
    todoFilter.value = '';
}