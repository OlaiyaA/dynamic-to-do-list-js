// Wait for the DOM to fully load before running the script
document.addEventListener('DOMContentLoaded', function() {
    // Step 1: Select DOM Elements
    const addButton = document.getElementById('add-task-btn'); // The "Add Task" button
    const taskInput = document.getElementById('task-input'); // The input field
    const taskList = document.getElementById('task-list'); // The unordered list for tasks

    // Step 2: Define the addTask function
    function addTask() {
        // Retrieve and trim the task input value
        const taskText = taskInput.value.trim();

        // Check if the input is empty
        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }

        // Step 3: Create a new list item (li) for the task
        const li = document.createElement('li');
        li.textContent = taskText;

        // Step 4: Create a "Remove" button for the task
        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';
        removeButton.className = 'remove-btn';

        // Add an event to remove the task when the button is clicked
        removeButton.onclick = function() {
            taskList.removeChild(li);
        };

        // Append the remove button to the list item
        li.appendChild(removeButton);

        // Append the list item to the task list
        taskList.appendChild(li);

        // Clear the input field after adding the task
        taskInput.value = '';
    }

    // Step 5: Attach event listeners
    addButton.addEventListener('click', addTask); // Add task on button click

    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addTask(); // Add task on pressing "Enter"
        }
    });

    // Step 6: Optional - Run addTask on DOMContentLoaded (if needed for preloading logic)
    // addTask(); // Uncomment this line if you want it to auto-run on load
});
