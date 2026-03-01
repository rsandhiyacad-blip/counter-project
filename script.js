let count = 0;

const countDisplay = document.getElementById("count");
const errorMsg = document.getElementById("error");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const clearBtn = document.getElementById("clear");

function updateUI() {
    countDisplay.innerHTML = count;

    if (count > 0) {
        clearBtn.style.display = "inline-block"
    } else {
        clearBtn.style.display = "none";
    }
}

incrementBtn.addEventListener("click", function () {
    count++;
    errorMsg.style.display = "none";
    updateUI();
});

decrementBtn.addEventListener("click", function () {
    if (count > 0) {
        count--;
        errorMsg.style.display = "none";
    } else {
        errorMsg.style.display = "block";
    }
    updateUI();
});

clearBtn.addEventListener("click", function () {
    count = 0;
    errorMsg.style.display = "none";
    updateUI();
})