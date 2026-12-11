
// 6. Interactive Component using Event Listeners

const greetBtn = document.getElementById("greetBtn");
const username = document.getElementById("username");
const message = document.getElementById("message");

greetBtn.addEventListener("click", () => {
    const name = username.value.trim();

    if (name === "") {
        message.textContent = "Please enter your name!";
    } else {
        message.textContent = `Hello, ${name}! Welcome to Cynaris Internship!`;
    }
});
// 