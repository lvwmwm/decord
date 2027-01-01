// Module ID: 16810
// Function ID: 16811
// Name: CurrencyDigits
// Dependencies: [16788]
// Exports: CurrencyDigits

// Module 16810 (CurrencyDigits)
import ToString from "ToString" /* 16788 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
