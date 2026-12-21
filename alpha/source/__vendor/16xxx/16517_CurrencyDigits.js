// Module ID: 16517
// Function ID: 16518
// Name: CurrencyDigits
// Dependencies: [16495]
// Exports: CurrencyDigits

// Module 16517 (CurrencyDigits)
import ToString from "ToString" /* 16495 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
