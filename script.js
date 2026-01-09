const counter = document.getElementById("counter");
const increment = document.getElementById("increment");
const decrement = document.getElementById("decrement");
const reset = document.getElementById("reset");

let value = 0;

function update() {
    counter.textContent = value;
    counter.style.transform = "scale(1.1)";
    setTimeout(() => {
        counter.style.transform = "scale(1)";
    }, 150);
}

increment.addEventListener("click", () => {
    value++;
    update();
});

decrement.addEventListener("click", () => {
    if (value > 0) {
        value--;
        update();
    }
});

reset.addEventListener("click", () => {
    value = 0;
    update();
});
