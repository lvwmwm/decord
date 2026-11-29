// Module ID: 15669
// Function ID: 15670
// Name: CurrencyDigits
// Dependencies: [15647]
// Exports: CurrencyDigits

// Module 15669 (CurrencyDigits)
import ToString from "ToString" /* 15647 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
