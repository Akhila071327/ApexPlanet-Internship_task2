// Form Validation
document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const formMsg = document.getElementById("formMsg");

    if(name === "" || email === "" || message === "") {
        formMsg.style.color = "red";
        formMsg.innerText = "Please fill in all fields.";
    } else if(!validateEmail(email)) {
        formMsg.style.color = "red";
        formMsg.innerText = "Please enter a valid email.";
    } else {
        formMsg.style.color = "green";
        formMsg.innerText = "Form submitted successfully!";
        document.getElementById("myForm").reset();
    }
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
}

// To-Do List Functionality
document.getElementById("addBtn").addEventListener("click", function() {
    const taskInput = document.getElementById("todoInput");
    const taskText = taskInput.value.trim();

    if(taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.innerText = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(deleteBtn);
    document.getElementById("todoItems").appendChild(li);
    taskInput.value = "";
});
