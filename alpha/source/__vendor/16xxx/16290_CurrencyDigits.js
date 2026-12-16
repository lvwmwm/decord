// Module ID: 16290
// Function ID: 16291
// Name: CurrencyDigits
// Dependencies: [16268]
// Exports: CurrencyDigits

// Module 16290 (CurrencyDigits)
import ToString from "ToString" /* 16268 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
