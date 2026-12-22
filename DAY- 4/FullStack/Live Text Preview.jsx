import { useState } from "react";

function App() {
    const [text, setText] = useState("");

    return (
        <div>
            <h1>Live Text Preview</h1>

            <input
                type="text"
                onChange={(e) => setText(e.target.value)}
            />

            <h2>You typed: {text}</h2>
        </div>
    );
}

export default App;