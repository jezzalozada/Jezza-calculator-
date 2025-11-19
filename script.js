function pressKey(value) {
    document.getElementById("screen").value += value;
}

function calculate() {
    let exp = document.getElementById("screen").value;

    try {
        let answer = eval(exp);
        document.getElementById("screen").value = answer;
    } catch {
        document.getElementById("screen").value = "Error";
    }
}

function clearScreen() {
    document.getElementById("screen").value = "";
}