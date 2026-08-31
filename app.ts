const startingBalance: number = 1000
const conversionRate: number = 1630
const feePercent: number = 0.02


const convertedAmount: number = startingBalance * conversionRate
const transactionFee: number = convertedAmount * feePercent
const finalAmount: number = convertedAmount - transactionFee

console.log("CURRENCY EXCHANGE RECEIPT")
console.log(" ")
console.log("Starting Amount:  USD " + startingBalance)
console.log("Conversion Rate:  " + conversionRate)
console.log("Converted Amount: NGN " + convertedAmount)
console.log("Transaction Fee:  NGN " + transactionFee)
console.log(" ")
console.log("Final Amount:     NGN " + finalAmount)