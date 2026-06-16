const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText !== "") {
    addTask(taskText);
    taskInput.value = "";
  }
});

function addTask(text) {
  const li = document.createElement("li");
  const taskInfo = document.createElement("span");
  taskInfo.className = "task-info";
  taskInfo.textContent = `${text} (Added: ${new Date().toLocaleString()})`;

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Complete";
  completeBtn.className = "complete-btn";
  completeBtn.onclick = () => markComplete(li, text);

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "edit-btn";
  editBtn.onclick = () => editTask(taskInfo);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = () => li.remove();

  actions.appendChild(completeBtn);
  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(taskInfo);
  li.appendChild(actions);

  pendingList.appendChild(li);
}

function markComplete(li, text) {
  li.remove();
  const completedLi = document.createElement("li");
  completedLi.textContent = `${text} (Completed: ${new Date().toLocaleString()})`;
  completedList.appendChild(completedLi);
}

function editTask(taskInfo) {
  const newText = prompt("Edit your task:", taskInfo.textContent.split(" (")[0]);
  if (newText) {
    taskInfo.textContent = `${newText} (Edited: ${new Date().toLocaleString()})`;
  }
}
