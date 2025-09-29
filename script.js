const newTodoInput = document.getElementById("new-todo");
const todoList = document.getElementById("todo-list");
const itemsLeft = document.getElementById("items-left");
const clearCompleted = document.getElementById("clear-completed");
const filters = document.querySelectorAll(".filter");
const themeToggle = document.getElementById("theme-toggle");

function updateItemsLeft() {
  const activeCount = todoList.querySelectorAll("li:not(.completed)").length;
  itemsLeft.textContent = `${activeCount} item${activeCount !== 1 ? 's' : ''} left`;
}

// ADD NEW TODO
newTodoInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter" && this.value.trim() !== "") {
    const li = createTodoItem(this.value);
    todoList.appendChild(li);
    this.value = "";
    updateItemsLeft();
  }
});

// CREATE TODO ITEM 
function createTodoItem(text) {
  const li = document.createElement("li");
  li.innerHTML = `<span>${text}</span>`;
  li.addEventListener("click", () => li.classList.toggle("completed"));
  
  // Enable drag & drop
  li.setAttribute("draggable", true);
  li.addEventListener("dragstart", handleDragStart);
  li.addEventListener("dragover", handleDragOver);
  li.addEventListener("drop", handleDrop);
  li.addEventListener("dragend", handleDragEnd);

  return li;
}

// TOGGLE COMPLETE 
todoList.querySelectorAll("li").forEach(li => {
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateItemsLeft();
  });

  // Make existing items draggable
  li.setAttribute("draggable", true);
  li.addEventListener("dragstart", handleDragStart);
  li.addEventListener("dragover", handleDragOver);
  li.addEventListener("drop", handleDrop);
  li.addEventListener("dragend", handleDragEnd);
});

// CLEAR COMPLETED 
clearCompleted.addEventListener("click", () => {
  document.querySelectorAll("#todo-list li.completed").forEach(li => li.remove());
  updateItemsLeft();
});

// FILTER 
filters.forEach(btn => {
  btn.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    document.querySelectorAll("#todo-list li").forEach(li => {
      if (filter === "all") li.style.display = "flex";
      if (filter === "active") li.style.display = li.classList.contains("completed") ? "none" : "flex";
      if (filter === "completed") li.style.display = li.classList.contains("completed") ? "flex" : "none";
    });
  });
});

//THEME TOGGLE
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
});

//  DRAG & DROP HANDLERS
let draggedItem = null;

function handleDragStart(e) {
  draggedItem = this;
  setTimeout(() => (this.style.display = "none"), 0);
}

function handleDragOver(e) {
  e.preventDefault();
  const draggingOverItem = this;
  if (draggedItem !== draggingOverItem) {
    const bounding = draggingOverItem.getBoundingClientRect();
    const offset = e.clientY - bounding.top;
    const middle = bounding.height / 2;
    if (offset > middle) {
      draggingOverItem.insertAdjacentElement("afterend", draggedItem);
    } else {
      draggingOverItem.insertAdjacentElement("beforebegin", draggedItem);
    }
  }
}

function handleDrop() {
  draggedItem.style.display = "flex";
  draggedItem = null;
}

function handleDragEnd() {
  this.style.display = "flex";
  draggedItem = null;
}

// INIT 
updateItemsLeft();
