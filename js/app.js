function calculateTax() {
    let amonut = document.getElementById("amount").value;
    let taxType = document.getElementById("taxType").value;

    if (taxType === "Withholding Tax") {
        calWithholdingTax(amonut);
        return;
    }
    if (taxType === "Payable Tax") {
        calPayableTax(amonut);
        return;
    }
    if (taxType === "Income Tax") {
        calIncomeTax(amonut);
        return;
    }
    if (taxType === "SSCL Tax") {
        calSsclTax(amonut);
        return;
    }
    if (taxType === "Leasing Calculations") {
        calLeasingTax(amonut);
        return;
    }

}

function calWithholdingTax(amount) {

}
function calPayableTax(amount) {

}
function calIncomeTax(amonut) {

}
function calSsclTax(amount) {

}
function calLeasingTax(amount) {

}