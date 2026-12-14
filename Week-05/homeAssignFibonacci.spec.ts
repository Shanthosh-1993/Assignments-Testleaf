function fibonacci(n: number): number {

    // Check for negative numbers
    if (n < 0) {
        throw new Error("Fibonacci is not defined for negative numbers");
    }

    // Initialize first two Fibonacci numbers
    let first: number = 0;
    let second: number = 1;

    // Loop to calculate Fibonacci number
    for (let i = 2; i <= n; i++) {

        let next = first + second;

        first = second;
        second = next;
    }

    // Return the nth Fibonacci number
    return first;
}

// Example function calls
console.log("Fibonacci of 0:", fibonacci(0));
console.log("Fibonacci of 1:", fibonacci(2));
console.log("Fibonacci of 5:", fibonacci(6));
console.log("Fibonacci of 7:", fibonacci(8));
console.log("Fibonacci of 10:", fibonacci(10));