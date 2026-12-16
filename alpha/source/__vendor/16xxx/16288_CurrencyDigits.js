// Module ID: 16288
// Function ID: 16289
// Name: CurrencyDigits
// Dependencies: [16266]
// Exports: CurrencyDigits

// Module 16288 (CurrencyDigits)
import ToString from "ToString" /* 16266 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
