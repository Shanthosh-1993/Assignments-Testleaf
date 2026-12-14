function factorial(n: number): number {

    // 1. Check whether the number is negative
    if (n < 0) {
        throw new Error("Factorial is not defined for negative numbers");
    }

    // 2. Initialize result
    let result: number = 1;

    // 3. Calculate factorial using for loop
    for (let i = 1; i <= n; i++) {
        result = result * i;
    }

    // 4. Return the result
    return result;
}

// 5. Example function calls
console.log("Factorial of 0:", factorial(0));
console.log("Factorial of 1:", factorial(1));
console.log("Factorial of 5:", factorial(5));
console.log("Factorial of 7:", factorial(7));

// 6. Negative number example
try {
    console.log(factorial(-2));
} catch (error) {
    console.log("Error:", (error as Error).message);
}