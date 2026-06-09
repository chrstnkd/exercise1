function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false; 
    }
    return true;
}

function generatePrimes() {
    const n = parseInt(document.getElementById('numberInput').value);
    const display = document.getElementById('resultDisplay');
    
    display.innerHTML = "";

    if (isNaN(n) || n < 2) {
        display.innerHTML = "Please enter an integer greater than or equal to 2.";
        return;
    }

    let primes = [];

    for (let i = 2; i <= n; i++) {
        if (isPrime(i)) {
            primes.push(i);
        }
    }

    display.innerHTML = "Prime numbers: " + primes.join(", ");
}