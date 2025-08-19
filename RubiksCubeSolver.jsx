import React, { useRef, useState, useEffect } from "react";
import cubejs from "cubejs";

export default function RubiksCubeSolver() {
    const videoRef = useRef(null);
    const [faces, setFaces] = useState([]);
    const [solution, setSolution] = useState("");

    useEffect(() => {
        navigator.mediaDevices.getUserMedia({ video: true })
            .then(stream => {
                videoRef.current.srcObject = stream;
            })
            .catch(err => console.error("Camera error:", err));
    }, []);

    const captureFace = () => {
        const faceColors = prompt("Enter colors (e.g. UUUUUUUUU):");
        setFaces(prev => [...prev, faceColors]);
    };

    const solveCube = () => {
        if (faces.length < 6) {
            alert("Capture all 6 faces first!");
            return;
        }
        const cubeString = faces.join("");
        try {
            const sol = cubejs.solve(cubeString);
            setSolution(sol);
        } catch {
            setSolution("Invalid cube data");
        }
    };

    return (
        <div style={{ textAlign: "center", color: "white", background: "#111", height: "100vh", padding: "20px" }}>
            <h1>Rubik's Cube Solver</h1>
            <video ref={videoRef} autoPlay style={{ width: "320px", border: "2px solid white" }}></video>
            <div>
                <button onClick={captureFace}>Capture Face</button>
                <button onClick={solveCube}>Solve Cube</button>
            </div>
            {solution && <p>Solution: {solution}</p>}
        </div>
    );
}
