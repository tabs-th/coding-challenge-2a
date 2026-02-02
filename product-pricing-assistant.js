let productName = "Hokas";
let costPerUnit = 80;
let basePrice = 165;
let discountRate = .15;
let salesTaxRate = .075;
let fixedMonthlyCosts = 4000;

let discountedPrice = basePrice * (1 - discountRate);
let finalPriceWithTax = discountedPrice * (1 + salesTaxRate);
let profitPerUnit = finalPriceWithTax - costPerUnit;
let breakEvenUnits = Math.ceil(fixedMonthlyCosts / profitPerUnit);
let isProfitablePerUnit = profitPerUnit > 0;

console.log("Product Name: " + productName);
console.log("Discounted Price (before tax): $" + discountedPrice.toFixed(2));
console.log("Final price with tax: $" + finalPriceWithTax.toFixed(2));
console.log("Profit per unit: $" + profitPerUnit.toFixed(2));
console.log("Break-even units: " + breakEvenUnits);
console.log("Per-unit profitability is " + isProfitablePerUnit);

