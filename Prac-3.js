
var bankName = "Secure Bank Ltd.";
let customerCount = 1;
const minIncome = 15000;

function calculateEMI(principal, rate, years) {
    let monthlyRate = rate / 12 / 100;
    let months = years * 12;

    if (monthlyRate === 0) {
        return principal / months;
    }

    let emi = principal * monthlyRate *
        Math.pow(1 + monthlyRate, months) /
        (Math.pow(1 + monthlyRate, months) - 1);

    return emi;
}

function calculateInterest(principal, rate, years) {
    return (principal * rate * years) / 100;
}

function checkEligibility(income, loan) {
    if (income >= minIncome) {
        if (loan <= income * 20) {
            return "You are eligible for the loan.";
        } else {
            return "Loan amount is too high.";
        }
    } else {
        return "You are not eligible due to low income.";
    }
}

function accountSummary(name, balance) {
    let result = "Customer: " + name + "<br>";
    result += "Account Balance: ₹" + balance + "<br>";

    if (balance >= 5000) {
        result += "Account Status: Good Balance";
    } else {
        result += "Account Status: Low Balance";
    }

    return result;
}

function calculate() {
    let name = document.getElementById("name").value;
    let balance = Number(document.getElementById("balance").value);
    let income = Number(document.getElementById("income").value);
    let loan = Number(document.getElementById("loan").value);
    let rate = Number(document.getElementById("rate").value);
    let years = Number(document.getElementById("years").value);

    let operation = document.getElementById("operation").value;
    let output = "";

    if (name === "") {
        alert("Please enter customer name.");
        return;
    }

    switch (operation) {

        case "emi":
            if (loan > 0 && rate >= 0 && years > 0) {
                let emi = calculateEMI(loan, rate, years);
                let total = emi * years * 12;

                output = "Monthly EMI: ₹" + emi.toFixed(2) +
                    "<br>Total Payment: ₹" + total.toFixed(2);
            } else {
                output = "Please enter valid loan details.";
            }
            break;

        case "interest":
            if (loan > 0 && rate >= 0 && years > 0) {
                let interest = calculateInterest(loan, rate, years);

                output = "Simple Interest: ₹" + interest.toFixed(2) +
                    "<br>Total Amount: ₹" + (loan + interest).toFixed(2);
            } else {
                output = "Please enter valid details.";
            }
            break;

        case "eligibility":
            if (income > 0 && loan > 0) {
                output = checkEligibility(income, loan);
            } else {
                output = "Please enter valid income and loan amount.";
            }
            break;

        case "balance":
            if (balance >= 0) {
                output = accountSummary(name, balance);
            } else {
                output = "Please enter a valid balance.";
            }
            break;

        default:
            output = "Invalid Operation.";
    }

    document.getElementById("result").innerHTML = output;
}

// Demonstration of variable scope
function scopeDemo() {
    var a = 10;
    let b = 20;
    const c = 30;

    return a + b + c;
}

// For loop: Interest table
function interestTable(amount, rate) {
    let result = "<br><br>Interest Table:<br>";

    for (let i = 1; i <= 5; i++) {
        let interest = calculateInterest(amount, rate, i);
        result += i + " Year: ₹" + interest.toFixed(2) + "<br>";
    }

    return result;
}

// While loop: Account summary
function accountTransactions(balance) {
    let count = 1;
    let result = "<br>Balance Summary:<br>";

    while (count <= 3) {
        result += "Month " + count + ": ₹" + balance.toFixed(2) + "<br>";
        count++;
    }

    return result;
}

// Do-while loop
function monthCounter() {
    let month = 1;

    do {
        month++;
    } while (month <= 3);

    return month - 1;
}

console.log("Bank Name:", bankName);
console.log("Customer Count:", customerCount);
console.log("Scope Demo:", scopeDemo());
console.log("Months:", monthCounter());
