// Module ID: 16652
// Function ID: 16653
// Name: CurrencyDigits
// Dependencies: [16630]
// Exports: CurrencyDigits

// Module 16652 (CurrencyDigits)
import ToString from "ToString" /* 16630 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
