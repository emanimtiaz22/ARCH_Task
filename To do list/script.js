let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask(){
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if(task === "") return;

    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
    displayTasks();
}

function displayTasks(){
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task,index)=>{
        let li = document.createElement("li");

        li.innerHTML = `
            ${task}
            <div>
                <button class="edit" onclick="editTask(${index})">Edit</button>
                <button class="delete" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        list.appendChild(li);
    });
}

function deleteTask(index){
    tasks.splice(index,1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

function editTask(index){
    let newTask = prompt("Edit Task:", tasks[index]);

    if(newTask !== null){
        tasks[index] = newTask;
        localStorage.setItem("tasks", JSON.stringify(tasks));
        displayTasks();
    }
}