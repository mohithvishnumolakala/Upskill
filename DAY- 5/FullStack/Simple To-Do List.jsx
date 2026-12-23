import { useState } from "react";

function App() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

    const addTask = () => {
        if (task.trim() !== "") {
            setTasks([...tasks, task]);
            setTask("");
        }
    };

    return (
        <div>
            <h1>My To-Do List</h1>

            <input
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Enter task"
            />

            <button onClick={addTask}>Add</button>

            {tasks.map((item, index) => (
                <p key={index}>{item}</p>
            ))}
        </div>
    );
}

export default App;