// 1. Create an enum for application environments
enum Environment {
    LOCAL,
    DEVELOPMENT,
    STAGING,
    PRODUCTION
}

// 2. Create a function named runTests
function runTests(env: Environment): void {

// 3. Print the environment
console.log("Running tests in " + Environment[env] + " environment");
}

// 4. Call the function using different enum values
runTests(Environment.LOCAL);
runTests(Environment.DEVELOPMENT);
runTests(Environment.STAGING);
runTests(Environment.PRODUCTION);