let allTasks = [];

function addTask() {
  let task = prompt("Specify the task below:");
  if (task !== null) {
    let taskId = allTasks.length + 1;
    allTasks.push(`${taskId}. ${task}`);
    displayTasks();
  }
}

function viewTasks() {
  let output = "<h3>Tasks:</h3>";
  if (allTasks.length === 0) {
    output += "<p>No tasks available.</p>";
  } else {
    allTasks.forEach(task => {
      output += `<p>${task}</p>`;
    });
  }
  document.querySelector(".output").innerHTML = output;
}

function removeTask() {
  viewTasks();
  let taskNumber = parseInt(prompt("Please enter the number of the task you'd like to remove:"));
  if (!isNaN(taskNumber) && taskNumber >= 1 && taskNumber <= allTasks.length) {
    allTasks.splice(taskNumber - 1, 1);
    displayTasks();
  } else {
    alert("Invalid task number. Please enter a valid number.");
  }
}

function exitApp() {
  alert("Please do come back!");
  // Additional actions before exiting if needed
}

function displayTasks() {
  viewTasks();
}