const PI = 3.1415;
const G = 6.6743e-11;

function calculateOrbitTime() {
    let radius = parseFloat(document.getElementById("radius").value);
    let mass = parseFloat(document.getElementById("mass").value);

    let T = Math.sqrt((4 * (PI * 2) * (radius * 3)) / (G * mass));

    let result = `The calculated orbit time for a celestial body orbiting a star
    with mass ${mass} kg at a radius of ${radius} m is ${T} seconds.`;

    document.getElementById("result").innerText = result;
}