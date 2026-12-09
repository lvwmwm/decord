// Module ID: 16107
// Function ID: 16108
// Name: CurrencyDigits
// Dependencies: [16085]
// Exports: CurrencyDigits

// Module 16107 (CurrencyDigits)
import ToString from "ToString" /* 16085 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
