// Module ID: 16068
// Function ID: 16069
// Name: CurrencyDigits
// Dependencies: [16046]
// Exports: CurrencyDigits

// Module 16068 (CurrencyDigits)
import ToString from "ToString" /* 16046 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
