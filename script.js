const video = document.getElementById('video');
const captureBtn = document.getElementById('capture');
const solveBtn = document.getElementById('solve');
const outputDiv = document.getElementById('output');

let faces = [];

// Start webcam
navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => video.srcObject = stream)
    .catch(err => console.error("Camera Error:", err));

captureBtn.addEventListener('click', () => {
    faces.push(prompt("Enter face colors (e.g. UUUUUUUUU):"));
    alert(`Face ${faces.length} captured`);
});

solveBtn.addEventListener('click', () => {
    if (faces.length < 6) {
        alert("Capture all 6 faces first!");
        return;
    }

    const cubeString = faces.join("");
    try {
        const solution = cubejs.solve(cubeString);
        outputDiv.innerHTML = `<p>Solution: ${solution}</p>`;
    } catch (error) {
        outputDiv.innerHTML = `<p style="color:red;">Invalid cube data</p>`;
    }
});
