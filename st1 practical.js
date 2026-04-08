function check() {
    let n = document.getElementById("num").value;
    let prime = true;

    if (n <= 1) prime = false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i == 0) {
            prime = false;
            break;
        }
    }

    document.getElementById("res").innerText =
        prime ? "Prime Number" : "Not Prime Number";
}