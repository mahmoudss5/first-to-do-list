let tasks=[];
let input = document.getElementById("taskInput");
let addTask = document.getElementById("addTask");
let clearAll = document.getElementById("clearAll");
let taskListEl = document.getElementById("tasklist");

renderTasks();

function renderTasks() {

tasks = JSON.parse(localStorage.getItem("tasks")) || [];

if (tasks.length && typeof tasks[0] === "string") {
    tasks = tasks.map(function(t){
        return { id: String(Date.now() + Math.random()), text: t, completed: false };
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

let listHtml = "";
for (let i = 0; i < tasks.length; i++) {
    var task = tasks[i];
    var lineClass = task.completed ? "line-through text-slate-400 text-white" : "";
    var checkedAttr = task.completed ? "checked" : "";
    listHtml += `
    <li class="  bg-gray-200 flex items-center justify-between px-4 py-2 border-b border-slate-200" data-id="${task.id}">
        <label class="flex items-center gap-3 cursor-pointer select-none">
            <input type="checkbox" class="h-5 w-5 accent-orange-500" ${checkedAttr} />
            <span class="text-slate-700 ${lineClass}">${task.text}</span>
        </label>
        <button class="text-red-600 hover:text-white hover:bg-red-600 border border-red-600 rounded px-2 py-1 text-sm" data-action="delete">✕</button>
    </li>`
}
taskListEl.innerHTML = listHtml;
}

addTask.addEventListener("click", function () {
    const value = (input?.value || "").trim();
    if (!value) return;
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    if (tasks.length && typeof tasks[0] === "string") {
        tasks = tasks.map(function(t){
            return { id: String(Date.now() + Math.random()), text: t, completed: false };
        });
    }
    tasks.push({ id: String(Date.now() + Math.random()), text: value, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    input.value = "";
    input.focus();
})


input?.addEventListener("keydown", function(e){
    if (e.key === "Enter") {
        addTask.click();
    }
});

clearAll.addEventListener("click", function () {
tasks=[];
localStorage.setItem("tasks", JSON.stringify(tasks));
renderTasks();
input?.focus();
})


taskListEl?.addEventListener("click", function(e){
    var target = e.target;
    var itemEl = target.closest("li[data-id]");
    if (!itemEl) return;
    var id = itemEl.getAttribute("data-id");

    if (target.matches('input[type="checkbox"]')) {
        tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        for (var i = 0; i < tasks.length; i++) {
            if (tasks[i].id === id) {
                tasks[i].completed = !!target.checked;
                break;
            }
        }
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
        return;
    }


    if (target.matches('button[data-action="delete"]')) {
        tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        tasks = tasks.filter(function(t){ return t.id !== id; });
        localStorage.setItem("tasks", JSON.stringify(tasks));
        renderTasks();
        return;
    }
});