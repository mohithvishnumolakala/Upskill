import { useState } from "react";

function App() {
    const [color, setColor] = useState("white");

    return (
        <div style={{ backgroundColor: color, padding: "50px" }}>
            <h1>Color Changer</h1>

            <button onClick={() => setColor("lightblue")}>
                Blue
            </button>

            <button onClick={() => setColor("lightgreen")}>
                Green
            </button>
        </div>
    );
}

export default App;