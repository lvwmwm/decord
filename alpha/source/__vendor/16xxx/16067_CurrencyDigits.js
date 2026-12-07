// Module ID: 16067
// Function ID: 16068
// Name: CurrencyDigits
// Dependencies: [16045]
// Exports: CurrencyDigits

// Module 16067 (CurrencyDigits)
import ToString from "ToString" /* 16045 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
