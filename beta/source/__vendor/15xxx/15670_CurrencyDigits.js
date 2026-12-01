// Module ID: 15670
// Function ID: 15671
// Name: CurrencyDigits
// Dependencies: [15648]
// Exports: CurrencyDigits

// Module 15670 (CurrencyDigits)
import ToString from "ToString" /* 15648 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
