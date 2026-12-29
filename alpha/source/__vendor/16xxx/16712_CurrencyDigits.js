// Module ID: 16712
// Function ID: 16713
// Name: CurrencyDigits
// Dependencies: [16690]
// Exports: CurrencyDigits

// Module 16712 (CurrencyDigits)
import ToString from "ToString" /* 16690 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
