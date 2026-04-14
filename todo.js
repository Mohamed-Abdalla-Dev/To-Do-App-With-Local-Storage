let input = document.querySelector(".input");
let submit = document.querySelector(".add");
let tasks = document.querySelector(".tasks");

// Empty Arry To Store The Tasks
let tasksArray = [];

// Check If Theres Tasks In Local Sorage
if (localStorage.getItem("tasks")) {
  tasksArray = JSON.parse(localStorage.getItem("tasks"));
}

// Trigger Get Data From Local Storge Function
getDataFromLocalStorage();

// Add Task
submit.onclick = function () {
  if (input.value !== "") {
    addTaskToArry(input.value); // Add Task To Arry Of Tasks
    input.value = ""; // Empty Input Field
  }
};

// Click On Task Element
tasks.addEventListener("click", (e) => {
  // Delete Button
  if (e.target.classList.contains("del")) {
    // Remove Task From Local Storge
    deleteTaskWith(e.target.parentElement.getAttribute("data-id"));
    // Remove Element From Page
    e.target.parentElement.remove();
  }
  // Task Element
  if (e.target.classList.contains("task")) {
    // Toggle Completed For The Task
    toggleStatusTaskWith(e.target.getAttribute("data-id"));
    // Toggle Done Class
    e.target.classList.toggle("done");
  }
});

function addTaskToArry(taskText) {
  // Tasks Data
  const task = {
    id: Date.now(),
    title: taskText,
    completed: false,
  };
  // push Task To Arry Of Tasks
  tasksArray.push(task);
  // Add Tasks To Page
  addElementsToPageFrom(tasksArray);
  // Add Tasks To Local Storge
  addDataToLocalStorgeFrom(tasksArray);
}

function addElementsToPageFrom(tasksArray) {
  // Empty The Tasks Div
  tasks.innerHTML = "";
  // Looping On Arry Of Tasks
  tasksArray.forEach((task) => {
    // Create Min Div
    let div = document.createElement("div");
    div.className = "task";
    // Check If Task Is Done
    if (task.completed) {
      div.className = "task done";
    }
    div.setAttribute("data-id", task.id);
    div.appendChild(document.createTextNode(task.title));
    // Create Delete Button
    let span = document.createElement("span");
    span.className = "del";
    span.appendChild(document.createTextNode("Delete"));
    // Append Button To Min Div
    div.appendChild(span);
    // Add Task Div To Main Tasks
    tasks.appendChild(div);
  });
}

function addDataToLocalStorgeFrom(tasksArray) {
  localStorage.setItem("tasks", JSON.stringify(tasksArray));
}

function getDataFromLocalStorage() {
  let data = localStorage.getItem("tasks");
  if (data) {
    let tasks = JSON.parse(data);
    addElementsToPageFrom(tasks);
  }
}

function deleteTaskWith(taskid) {
  // For Explain Only
  // for (let i = 0; i < tasksArray.length; i++) {
  //   console.log(`${tasksArray[i].id} === ${taskid}`);
  // }
  tasksArray = tasksArray.filter((tasks) => tasks.id != taskid);
  addDataToLocalStorgeFrom(tasksArray);
}

function toggleStatusTaskWith(taskid) {
  for (let i = 0; i < tasksArray.length; i++) {
    if (tasksArray[i].id == taskid) {
      tasksArray[i].completed == false
        ? (tasksArray[i].completed = true)
        : (tasksArray[i].completed = false);
    }
  }
  addDataToLocalStorgeFrom(tasksArray);
}
