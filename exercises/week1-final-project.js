
// ===== NUMBER ANALYSIS TOOL =====

// 1. Input Validation
const getInput = digit => {
    if (Number.isInteger(digit) && digit > 0) {
        return digit;
    } else {
        console.log("Enter a positive integer");
        return null;
    }
};

// 2. Even / Odd Checker
function checkEvenOdd(num) {
    if (num % 2 === 0) {
        console.log("Type: Even");
    } else {
        console.log("Type: Odd");
    }
}

// 3. Multiplication Table
function multiplicationTable(num) {
    console.log("Multiplication Table");

    for (let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}

// 4. Summation
function summation(num) {
    let sum = 0;

    for (let i = 1; i <= num; i++) {
        sum = sum + i;
    }

    return sum;
}

// 5. Divisor Finder
function findDivisors(num) {
    let divisors = "";

    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            if (divisors !== "") {
                divisors += ", ";
            }
            divisors += i;
        }
    }

    console.log("Divisors: " + divisors);
}

// ===== MAIN PROGRAM =====

let num = getInput(5);

if (num !== null) {
    checkEvenOdd(num);

    multiplicationTable(num);

    let result = summation(num);
    console.log("Sum from 1 to " + num + " = " + result);

    findDivisors(num);
}

// ===== ANALYSIS COMPLETE =====
