//Select DOM elements
const input = document.getElementById("todo-input");
const addbutton = document.getElementById("add-button");
const list = document.getElementById("todo-lists");

//Try to load save todos from localstorage(if any)
const saved = localStorage.getItem("todos");
const todos = saved ? JSON.parse(saved) : [];

//Function to save todos
function saveTodos() {
  // Save current todos array to localstorage
  localStorage.getItem("todos", JSON.stringify(todos));
}

//Create a DOM node for a todo object and append it to the list
function createTodoNode(todo, index) {
  const li = document.createElement("li");

  // Checkbox to toggle completion
  const Checkbox = document.createElement("input");
  Checkbox.type = "checkbox";
  Checkbox.checked = !!todo.completed; //!! double not is used to convert a boolean equivalent value to a exact bollean  e.g. if "hello" -- true, "123" -- true, " " null -- false
  /*const str = "Name"
    !str => output = false
    !!str => output = true
    const str = null
    !str => output = true
    !!str => output = false */
  Checkbox.addEventListener("change", () => {
    todo.completed = Checkbox.checked;

    //Visual feedback: strike -through when completed
    textSpan.style.textDecoration = todo.completed ? "line-through" : "";
    saveTodos();
  });
  //Text of the todo
  const textSpan = document.createElement("span");
  textSpan.textContent = todo.text;
  textSpan.style.margin = "0 8px";
  if (todo.completed) {
    textSpan.style.textDecoration = "line-through";
  }
  //Add double-click event listener to edit todo
  textSpan.addEventListener("dblclick", () => {
    const newText = prompt("Edit todo", todo.text);
    if (newText !== null) {
      todo.text = newText.trim();
      textSpan.textContent = todo.text;
      saveTodos();
    }
  })
  
  //Delete todo button
  const Deletebutton = document.createElement("button");
  Deletebutton.textContent = "Delete";
  Deletebutton.addEventListener("click", () => {
    todos.splice(index, 1);
    render();
    saveTodos();
  });
  li.appendChild(Checkbox);
  li.appendChild(textSpan);
  li.appendChild(Deletebutton);
  return li;
}

//Render the whole todo list from todos array
function render() {
  list.innerHTML = "";

  //Recreate each item
  todos.forEach((todo, index) => {
    const node = createTodoNode(todo, index); // this todo is a object . and when we seb=nd a object to a function then we send the objects reference
    //console.log(node, todo, todos)
    list.appendChild(node);
  });
}

function addTodo() {
  const text = input.value.trim();
  if (!text) {
    return;
  }
  //Push a new todo object
  todos.push({ text: text, completed: false });
  input.value = '';
  render();
  saveTodos();
}

addbutton.addEventListener("click", addTodo);
input.addEventListener('keydown', (e)=>{
    if(e.key == 'Enter'){
        addTodo();
    }
})
render();