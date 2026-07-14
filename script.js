let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks(tasks);

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function addTask(){

    let input=document.getElementById("taskInput");

    if(input.value===""){
        return;
    }

    tasks.push({
        text:input.value,
        completed:false
    });

    input.value="";

    saveTasks();

    displayTasks(tasks);
}

function displayTasks(list){

    let taskList=document.getElementById("taskList");

    taskList.innerHTML="";

    list.forEach((task,index)=>{

        let li=document.createElement("li");

        li.innerHTML=`
            ${task.text}

            <button onclick="completeTask(${index})">Done</button>

            <button onclick="deleteTask(${index})">Delete</button>
        `;

        if(task.completed){
            li.classList.add("completed");
        }

        taskList.appendChild(li);
    });
}

function completeTask(index){
    tasks[index].completed=!tasks[index].completed;
    saveTasks();
    displayTasks(tasks);
}

function deleteTask(index){
    tasks.splice(index,1);
    saveTasks();
    displayTasks(tasks);
}

function showAll(){
    displayTasks(tasks);
}

function showActive(){
    let active=tasks.filter(task=>!task.completed);
    displayTasks(active);
}

function showCompleted(){
    let completed=tasks.filter(task=>task.completed);
    displayTasks(completed);
}