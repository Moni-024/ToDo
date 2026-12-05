
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");


let tasks = [];



function addTask() {

    const taskText = taskInput.value.trim();

    
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    
    tasks.push(task);

    
    taskInput.value = "";

    
    displayTasks();
}



function displayTasks() {

    
    taskList.innerHTML = "";

   
    if (tasks.length === 0) {

        taskList.innerHTML =
            '<p class="empty-message">No tasks yet. Add your first task!</p>';

    }

    
    tasks.forEach(function(task) {

        
        const li = document.createElement("li");

       
        const span = document.createElement("span");

        span.textContent = task.text;
        span.className = "task-text";

        
        if (task.completed) {
            span.classList.add("completed");
        }

        
        const completeBtn = document.createElement("button");

        completeBtn.textContent =
            task.completed ? "Undo" : "Complete";

        completeBtn.className = "complete-btn";

        completeBtn.onclick = function() {
            toggleTask(task.id);
        };

        
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = function() {
            deleteTask(task.id);
        };

        
        li.appendChild(span);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        
        taskList.appendChild(li);

    });

    
    updateStats();
}



function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;

    });

    displayTasks();
}



function deleteTask(id) {

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    displayTasks();
}



function updateStats() {

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = tasks.length - completed;

    totalTasks.textContent = tasks.length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;
}



addBtn.addEventListener("click", addTask);



taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});



displayTasks();
