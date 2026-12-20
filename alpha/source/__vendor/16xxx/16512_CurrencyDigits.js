// Module ID: 16512
// Function ID: 16513
// Name: CurrencyDigits
// Dependencies: [16490]
// Exports: CurrencyDigits

// Module 16512 (CurrencyDigits)
import ToString from "ToString" /* 16490 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
