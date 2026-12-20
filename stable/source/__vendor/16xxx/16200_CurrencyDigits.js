// Module ID: 16200
// Function ID: 16201
// Name: CurrencyDigits
// Dependencies: [16178]
// Exports: CurrencyDigits

// Module 16200 (CurrencyDigits)
import ToString from "ToString" /* 16178 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
