function press(value) {
    document.getElementById("display").value += value;
}
function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {
    let exp = document.getElementById("display").value;

    try {
        let result = eval(exp);
        document.getElementById("display").value = result;
    } catch (error) {
        document.getElementById("display").value = "Error";
    }
}