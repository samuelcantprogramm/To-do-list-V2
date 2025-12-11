const Task_Input = document.getElementById("taskInput");
const Add_Button = document.getElementById("addBtn");
const Task_List = document.getElementById("taskList");
const Search_Input = document.getElementById("searchInput");

// load save task on page loading
window.addEventListener("load", () => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(text => {
        createTask(text);
    });
});

// save task in localStorage
function saveTasks() {
    const tasks = [];

    document.querySelectorAll("#taskList li span").forEach(span => {
        tasks.push(span.textContent);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// task creation function 
function createTask(Task_Value) {

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = Task_Value;

    // Create Buttons
    const Edit_Button = document.createElement("button");
    const Delete_Button = document.createElement("button");
    Edit_Button.textContent = "Edit";
    Delete_Button.textContent = "Delete";

    // Append to <li>
    li.appendChild(span);
    li.appendChild(Edit_Button);
    li.appendChild(Delete_Button);
    Task_List.appendChild(li);


    // Delete Logic
    Delete_Button.addEventListener("click", () => {
        li.remove();
        saveTasks();
    });


    // Edit / Save Logic
    Edit_Button.addEventListener("click", () => {

        // If in EDIT mode:
        if (Edit_Button.textContent === "Edit") {

            const originalValue = span.textContent;

            const Edit_Input = document.createElement("input");
            Edit_Input.value = originalValue;

            li.replaceChild(Edit_Input, span);
            Edit_Button.textContent = "Save";


            // SAVE HANDLER
            Edit_Button.addEventListener("click", function saveHandler() {

                if (Edit_Button.textContent !== "Save") return;

                const newValue = Edit_Input.value.trim();

                // Empty validation
                if (newValue === "") {
                    alert("Task cannot be empty.");
                    return;
                }

                // Replace input to span
                span.textContent = newValue;
                li.replaceChild(span, Edit_Input);
                Edit_Button.textContent = "Edit";
                saveTasks();
                Edit_Button.removeEventListener("click", saveHandler);
            });

        }

    });

}



// Add Button
Add_Button.addEventListener("click", () => {
    const Task_Value = Task_Input.value.trim();
    if (Task_Value === "") {
        alert("Empty Task");
        return;
    }

    // Checks for duplicated tasks
    const allTasks = Array.from(document.querySelectorAll("#taskList li span"))
        .map(span => span.textContent.toLowerCase());

    if (allTasks.includes(Task_Value.toLowerCase())) {
        alert("Task already exists.");
        return;
    }

    createTask(Task_Value);
    saveTasks();

    Task_Input.value = "";
});



// Search Button
Search_Input.addEventListener("input", () => {

    const Search_Value = Search_Input.value.trim().toLowerCase();
    const Task_Items = document.querySelectorAll("#taskList li");

    Task_Items.forEach(li => {
        const text = (li.querySelector("span")?.textContent || "").toLowerCase();

        if (text.includes(Search_Value)) {
            li.style.display = "";
        } else {
            li.style.display = "none";
        }
    });

});
