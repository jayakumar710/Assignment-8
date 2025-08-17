var input01 = document.getElementById("one")
var input02 = document.getElementById("two")

function add() {
    var Add = document.createElement("li")
    Add.innerHTML = "<input type='checkbox'onchange ='toggleComplete(this)'>" + "<span>"
        + input02.value + "</span>" + "<button onclick='deleteon(this)' style='background-color:rgb(216, 42, 42); color:white; border-radius:8px; ' > Delete </button>" +
        "<button onclick='edit(this)' style='background-color:rgb(252, 255, 77); color:block; border-radius:8px; '> Edit </button>"
    input01.append(Add)
    input02.value = " "
}

function deleteon() {
    event.target.parentElement.remove()
}

function edit(button) {
    var li = button.parentElement
    var span = li.querySelector("span")
    var currentText = span.textContent.trim()
    var newTask = prompt("Enter Your New Task", currentText)
    if (newTask) {
        span.textContent = newTask;
    }
}

function toggleComplete(checkbox) {
    var span = checkbox.nextElementSibling
    if (checkbox.checked) {
        span.style.textDecoration = "line-through"
        span.style.color = "blue"
    }
    else {
        span.style.textDecoration = "none"
        span.style.color = "block"
    }
}


