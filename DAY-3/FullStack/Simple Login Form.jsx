import { useState } from "react";

function App() {
    const [name, setName] = useState("");

    return (
        <div>
            <h1>Login Form</h1>

            <input
                type="text"
                placeholder="Enter username"
                onChange={(e) => setName(e.target.value)}
            />

            <button onClick={() => alert("Welcome " + name)}>
                Login
            </button>
        </div>
    );
}

export default App;