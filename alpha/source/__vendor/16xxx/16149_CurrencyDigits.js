// Module ID: 16149
// Function ID: 16150
// Name: CurrencyDigits
// Dependencies: [16127]
// Exports: CurrencyDigits

// Module 16149 (CurrencyDigits)
import ToString from "ToString" /* 16127 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
