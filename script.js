// This runs as soon as the page finishes loading
window.onload = function() {
    loadTasks();
};

function addTask() {
    let input = document.getElementById("taskInput");
    let taskValue = input.value;

    if (taskValue.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    // 1. Show it on the screen
    createTaskElement(taskValue);

    // 2. SAVE it to the browser's memory
    saveTaskToLocal(taskValue);

    input.value = "";
}

function createTaskElement(taskValue) {
    let li = document.createElement("li");
    li.innerHTML = `
        <span onclick="toggleComplete(this)">${taskValue}</span> 
        <button class="delete-btn" onclick="removeTask(this)">Delete</button>
    `;
    document.getElementById("taskList").appendChild(li);
}

// Don't forget this new function at the bottom of script.js!
function toggleComplete(element) {
    element.classList.toggle("completed");
}

function saveTaskToLocal(task) {
    // Get existing tasks or start with an empty list
    let tasks = localStorage.getItem("myTasks") ? JSON.parse(localStorage.getItem("myTasks")) : [];
    tasks.push(task);
    // Save the updated list back to storage
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = localStorage.getItem("myTasks") ? JSON.parse(localStorage.getItem("myTasks")) : [];
    tasks.forEach(task => createTaskElement(task));
}

function removeTask(btn) {
    let taskText = btn.parentElement.querySelector("span").innerText;
    btn.parentElement.remove();
    
    // Update storage: Remove the deleted task from memory
    let tasks = JSON.parse(localStorage.getItem("myTasks"));
    let filteredTasks = tasks.filter(t => t !== taskText);
    localStorage.setItem("myTasks", JSON.stringify(filteredTasks));
}
let now = new Date();
let timeString = now.toLocaleDateString() + " " + now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

function createTaskElement(taskValue) {
    let li = document.createElement("li");
    
    // We added onclick="toggleComplete(this)" to the span
    li.innerHTML = `
    <div class="task-info">
        <span onclick="toggleComplete(this)">${taskValue}</span>
        <small class="task-time">${timeString}</small>
        </div> 
        <button class="delete-btn" onclick="removeTask(this)">Delete</button>
    `;
    
    document.getElementById("taskList").appendChild(li);
}

// This new function handles the line-through
function toggleComplete(element) {
    element.classList.toggle("completed");
}
function clearAll() {
    if (confirm("Are you sure you want to delete ALL tasks?")) {
        // 1. Clear the screen
        document.getElementById("taskList").innerHTML = "";
        
        // 2. Clear the LocalStorage
        localStorage.removeItem("myTasks");
    }
}
// Check if we are on the contact page before running form logic
if (document.getElementById("contactForm")) {
    document.getElementById("contactForm").addEventListener("submit", function(event) {
        event.preventDefault(); // Prevents the page from refreshing
        
        let name = document.getElementById("userName").value;
        let status = document.getElementById("formStatus");
        
        status.innerText = "Thank you, " + name + "! Your message has been sent (simulated).";
        
        this.reset(); // Clears the form
    });
}
function filterTasks() {
    let searchValue = document.getElementById("searchInput").value.toLowerCase();
    let taskItems = document.querySelectorAll("#taskList li");

    taskItems.forEach(item => {
        let taskText = item.querySelector("span").innerText.toLowerCase();
        
        // If the task text contains the search letters, show it. Otherwise, hide it.
        if (taskText.indexOf(searchValue) > -1) {
            item.style.display = ""; // Show
        } else {
            item.style.display = "none"; // Hide
        }
    });
}