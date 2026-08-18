let todos = []; 

document.getElementById("addBtn").addEventListener("click", function(){

    let taskInput = document.getElementById("taskInput");
 
    let totalCount = document.getElementById("totalCount");
    totalCount.textContent = Number(totalCount.textContent) + 1;

    let activeCount = document.getElementById("activeCount");
    activeCount.textContent = Number(activeCount.textContent) + 1;

    let todoList = document.getElementById("todoList");
    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    li.textContent = taskInput.value;
    li.appendChild(checkbox)
    todoList.appendChild(li);

    let todo = {
        id: Date.now(),
        task: taskInput.value,
        completed: false
    }

    todos.push(todo);

    taskInput.value = "";

    let emptyMessage = document.getElementById("emptyMessage")
    emptyMessage.textContent = "";

    checkbox.addEventListener("change", function(){
        todo.completed = checkbox.checked;

        activeCount.textContent = Number(activeCount.textContent) - 1;

        let completedCount = document.getElementById("completedCount");

        completedCount.textContent = Number(completedCount.textContent) + 1

            document.getElementById("clearCompletedBtn").addEventListener("click", function(){

                totalCount.textContent = Number(totalCount.textContent) - Number(completedCount.textContent);

                completedCount.textContent = Number(0);

                todos = todos.filter(todo => !todo.completed);

                renderTodos(todos);
                })
    })

})

function renderTodos(todos){
    todoList.textContent = "";

    for(let todo of todos){
        let li = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        li.textContent = todo.task;
        li.appendChild(checkbox)
        todoList.appendChild(li);

        checkbox.addEventListener("change", function(){
        todo.completed = checkbox.checked;

        activeCount.textContent = Number(activeCount.textContent) - 1;

        let completedCount = document.getElementById("completedCount");

        completedCount.textContent = Number(completedCount.textContent) + 1
        })
    }

}