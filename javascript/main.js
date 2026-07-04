 function addTask() {
                var taskInput = document.getElementById("taskInputId").value;
                if (taskInput) {
                    alert("Task added: " + taskInput);
                    prompt("Task added: " + taskInput);
                    confirm("Task added: " + taskInput); 
                    console.log("Task added: " + taskInput);
                    document.getElementById("taskMessage").innerHTML = "Task added: " + taskInput;
                    return false; // Prevent form submission
                    // document.getElementById("taskFormId").reset();
                } else {
                    alert("Please enter a task.");
                    document.getElementById("taskMessage").innerHTML = "Task should not be empty.";
                    return false; // Prevent form submission
                }
            }