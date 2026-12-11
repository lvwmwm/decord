// Module ID: 16167
// Function ID: 16168
// Name: CurrencyDigits
// Dependencies: [16145]
// Exports: CurrencyDigits

// Module 16167 (CurrencyDigits)
import ToString from "ToString" /* 16145 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
