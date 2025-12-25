// ----------------------------------------------------------------------------
// MAIN DATA
// ----------------------------------------------------------------------------
let tasks = [];

// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------
function addItem() {
  // 1- Create a new task object
  let task = {};

  // 2- Set the description from the text field
  task.description = document.getElementById("description").value;

  // 3- Set the priority from select field
  task.priority = document.getElementById("priority").value;

  // 4- Add the new object to the array
  tasks.push(task);

  console.log(tasks);
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);

