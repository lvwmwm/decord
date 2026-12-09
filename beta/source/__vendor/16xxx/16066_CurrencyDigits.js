// Module ID: 16066
// Function ID: 16067
// Name: CurrencyDigits
// Dependencies: [16044]
// Exports: CurrencyDigits

// Module 16066 (CurrencyDigits)
import ToString from "ToString" /* 16044 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
