const addBtn = document.getElementById("add-btn");
const todoInput = document.getElementById("todo-text");
const todoList = document.getElementById("todo-list");

let draggedItem = null;

todoList.addEventListener("dragover", (e) => {
    e.preventDefault();
    const afterElement = getDragAfterElement(todoList, e.clientY);
    if (afterElement == null){
        todoList.appendChild(draggedItem);
    } else{
        todoList.insertBefore(draggedItem, afterElement);
    }
});

// Add To do
addBtn.addEventListener("click", () =>{
    const text = todoInput.value.trim();
    if(!text) return;

    const todoItem = document.createElement("div");
    todoItem.className = "todo-item";
    todoItem.setAttribute("draggable", "true");

    const check = document.createElement("span");
    check.className = "material-symbols-outlined todo-check";
    check.textContent = "circle";
    check.addEventListener("click", () =>{
        check.textContent = check.textContent === "circle" ? "check_circle" : "circle";
    });

    const todoText = document.createElement("span");
    todoText.className = "todo-text";
    todoText.textContent = text;

    const settings = document.createElement("div");
    settings.className = "todo-settings";

    ["edit", "invert_colors", "cancel"].forEach(icon => {
        const span = document.createElement("span");
        span.className = "material-symbols-outlined";
        span.textContent = icon;

        // Delete
        if(icon === "cancel") {
            span.addEventListener("click", () => todoItem.remove());
        }
        settings.appendChild(span);

        // Edit
        if(icon === "edit") {
            span.addEventListener("click", () => {
                const input = document.createElement("input");
                input.type = "text";
                input.value = todoText.textContent;
                input.className = "edit-input";
                
                todoItem.replaceChild(input, todoText);

                input.addEventListener("blur", () => {
                    todoText.textContent = input.value;
                    todoItem.replaceChild(todoText, input);
                });
                input.addEventListener("keydown", (e) => {
                    if (e.key === "Enter") {
                        todoText.textContent = input.value;
                        todoItem.replaceChild(todoText, input);
                    }
                });
            });
        }

        // Color Change
        if (icon === "invert_colors") {
            span.addEventListener("click", () => {
                const color = prompt("색상을 입력하세요. (예: #ff0000 또는 red): ", todoItem.style.backgroundColor);
                if (color) todoItem.style.backgroundColor = color;
            });
        }

        settings.appendChild(span);
    });

    // Drag & Drop
    todoItem.addEventListener("dragstart", () => {
        draggedItem = todoItem;
        e.target.classList.add("dragging");
    });

    todoItem.addEventListener("dragend", () => {
        e.target.classList.remove("dragging");
        draggedItem = null;
    });

    todoItem.appendChild(check);
    todoItem.appendChild(todoText);
    todoItem.appendChild(settings);

    todoList.appendChild(todoItem);
    todoInput.value = "";
});

function getDragAfterElement(container, y){
    const draggableElements = [...container.querySelectorAll(".todo-item:not(.dragging)")];
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child};
        } else{
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

todoList.addEventListener("dragover", (e) => {
    e.preventDefault();
    const afterElement = getDragAfterElement(todoList, e.clientY);
    if (afterElement == null){
        todoList.appendChild(draggedItem);
    } else {
        todoList.insertBefore(draggedItem, afterElement);
    }
});



