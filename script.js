const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const addBtn = document.querySelector("#add-btn");
const taskList = document.querySelector("#task-list");

// Create Task Function

function createTaskElement (task , isCompleted = false){

    let li = document.createElement("li")
   
    let taskText = document.createElement("span")
    taskText.textContent = task;


    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.classList.add("delete-btn")

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-button")

    
    
    if(isCompleted){
        li.classList.add("completed")
    }
    
    li.append(taskText,delBtn,editBtn)
    taskList.append(li);
    
}

// Update Task Function

function updateStats (){
    const total = taskList.querySelectorAll("li").length;
    const completed = taskList.querySelectorAll("li.completed").length;
    const pending = total - completed;
    
    const todoStats = document.querySelector("#todo-stats");

    todoStats.textContent = `Total: ${total} Pending ${pending} Completed ${completed}`

    
}

// Add Event Listener

taskForm.addEventListener("submit", (event)=>{
    event.preventDefault();

   let inputValue = taskInput.value.trim();
   console.log(inputValue);

   if(inputValue === ""){
    console.log("Empty Input!")
    return;
   }


   createTaskElement(inputValue);
   savedTask();

   taskInput.value = "";
})


// Saved Task

function savedTask(){

    let tasks = [];

    taskList.querySelectorAll("li").forEach((li)=>{
        const taskText = li.querySelector("span").textContent;
        const isDone = li.classList.contains("completed");  
        
        const taskObject = {
                text: taskText,
                completed: isDone
                
            }
    
            tasks.push(taskObject);
        
    });



localStorage.setItem("myTasks", JSON.stringify(tasks));
updateStats();

}

// Event Delegation

taskList.addEventListener("click", (event)=>{
    if (event.target.classList.contains("delete-btn")) {
        event.target.parentElement.remove()
        savedTask();
        
    }

    else if(event.target.tagName === "SPAN"){

        event.target.parentElement.classList.toggle("completed");
        savedTask();

    }

    else if(event.target.classList.contains("edit-button")){
        let editText = event.target.parentElement.querySelector("span");

        let oldText = editText.textContent;
        let updateText = prompt("Enter your Updated Text here!", oldText);

        if(updateText !== null && updateText.trim() !== ""){

            editText.textContent = updateText.trim();
            savedTask();

        }

        else{
            if(updateText === null)
                return;
            alert("Invalid Input")
            
        }


    }
})

// Load Tasks 

function loadTasks(){
    const savedData = localStorage.getItem("myTasks");
    if(savedData){
        let parsedData = JSON.parse(savedData);
        parsedData.forEach((task)=>{
            createTaskElement(task.text, task.completed)
        })
    }

    updateStats();
    
}

loadTasks()