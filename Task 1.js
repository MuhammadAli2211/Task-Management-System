
let selectedTask = null;
function addTask() {

    let task = document.getElementById("task").value;
    let desc = document.getElementById("desc").value;
    let date = document.getElementById("date").value;

    if (!task || !desc || !date) {
        alert("Fill all fields");
        return;
    }
       let selectedDate = new Date(date);
    let today = new Date();

    if (selectedDate <= today) {
        alert("The deadline must be a future date.");
        return;
    }

    let allTasks = JSON.parse(localStorage.getItem("myTasks")) || [];

    let taskObj = {
        taskName: task,
        description: desc,
        dueDate: date
    };

    if (selectedTask === null) {
        allTasks.push(taskObj);
    } else {
        allTasks[selectedTask] = taskObj;
        selectedTask = null;
        document.querySelector("button").innerText = "Submit";
    }

    localStorage.setItem("myTasks", JSON.stringify(allTasks));

    document.querySelector("form").reset();

    showTask();
}

function showTask() {

    let taskList = document.getElementById("task-list");
    taskList.innerHTML = "";

    let allTasks = JSON.parse(localStorage.getItem("myTasks")) || [];

    allTasks.forEach((item, i) => {

        let div = document.createElement("div");
        div.classList.add("card");


        div.innerHTML = `
    <strong>Task:</strong> ${item.taskName} <br>
    <strong>Desc:</strong> ${item.description} <br>
    <strong>Date:</strong> ${item.dueDate}
    <br><br>

    <button onclick="editTask(${i})" class="edit-btn">EDIT</button>
    <button onclick="deleteTask(${i})" class="delete-btn">DELETE</button>
`;


        taskList.appendChild(div);
    });
}


function editTask(index) {

    let allTasks = JSON.parse(localStorage.getItem("myTasks")) || [];

    selectedTask = index;

    let task = allTasks[index];

    document.getElementById("task").value = task.taskName;
    document.getElementById("desc").value = task.description;
    document.getElementById("date").value = task.dueDate;

    document.querySelector("button").innerText = "Update";
}



function deleteTask(index) {

    if (!confirm("Delete this task?")) return;

    let allTasks = JSON.parse(localStorage.getItem("myTasks")) || [];

    allTasks.splice(index, 1);

    localStorage.setItem("myTasks", JSON.stringify(allTasks));

    showTask();
}



window.onload = showTask;
