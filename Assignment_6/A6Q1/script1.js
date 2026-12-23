let count = 0;

//get counter element
const counter = document.getElementById("count");

// Function to update counter
function updateCounter() {

    counter.innerText = count;

    // Change color according to value
    if (count > 0) {
        counter.style.color = "green";
    }
    else if (count < 0) {
        counter.style.color = "red";
    }
    else {
        counter.style.color = "black";
    }
}

// Increment function
function increment() {
    count++;
    updateCounter();
}

// Decrement function
function decrement() {
    count--;
    updateCounter();
}

// Reset function
function reset() {
    count = 0;
    updateCounter();
}

//Initial display
updateCounter();
