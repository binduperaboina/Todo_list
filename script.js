function addTask(){

let taskText = document.getElementById("taskInput").value;
let taskTime = document.getElementById("taskTime").value;

if(taskText === ""){
alert("Enter a task");
return;
}

let li = document.createElement("li");

li.innerHTML = `
<span>
${taskText} - ${taskTime}
</span>

<div>
<button class="completeBtn" onclick="completeTask(this)">Complete</button>
<button class="deleteBtn" onclick="deleteTask(this)">Delete</button>
</div>
`;

document.getElementById("taskList").appendChild(li);

document.getElementById("taskInput").value="";
document.getElementById("taskTime").value="";
}

function deleteTask(button){
button.parentElement.parentElement.remove();
}

function completeTask(button){

let task = button.parentElement.parentElement.querySelector("span");

task.classList.toggle("completed");

}