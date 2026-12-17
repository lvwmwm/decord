// Module ID: 16329
// Function ID: 16330
// Name: CurrencyDigits
// Dependencies: [16307]
// Exports: CurrencyDigits

// Module 16329 (CurrencyDigits)
import ToString from "ToString" /* 16307 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
