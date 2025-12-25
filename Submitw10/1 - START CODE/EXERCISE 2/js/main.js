 

// Generate a random hexadecimal color
function getRandomHexColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

const button = document.querySelector("button");
const colorLabel = document.getElementById("result-color");

button.addEventListener("click", () => {
    const color = getRandomHexColor();
    document.body.style.backgroundColor = color;
    colorLabel.textContent = color;
});

