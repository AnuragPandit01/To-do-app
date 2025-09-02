document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("todo-input");
  const taskBtn = document.getElementById("add-task-btn");
  const taskList = document.getElementById("todo-list");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task) => renderTask(task));

  taskBtn.addEventListener("click", () => {
    const taskText = todoInput.value.trim();
    if (taskText === "") return;

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };
    tasks.push(newTask);
    savetask();
    renderTask(newTask);
    todoInput.value = ""; //clear input field
    console.log(tasks);
  });
  todoInput.addEventListener('keydown',(e)=>{
    if(e.key==='Enter'){
      taskBtn.click();
    }
  });

  function renderTask(task) {
    const li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    li.className ="flex justify-between items-center bg-[#dee2e6] text-gray-800 p-2 rounded-lg shadow-md ";
    if (task.completed) li.classList.add("completed");
    li.innerHTML = `<span class="text-lg font-bold p-2">${task.text}</span>
    <button class="w-24 bg-[#e63946] text-white p-1 rounded-xl cursor-pointer">delete</button>
    `;

    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;
      task.completed = !task.completed;
      li.classList.toggle("completed");
      savetask();
    });

    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation(); //prevent toggle from firing
      tasks = tasks.filter((t) => t.id !== task.id);
      li.remove();
      savetask();
    });
    taskList.appendChild(li);
  }

  function savetask() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});


