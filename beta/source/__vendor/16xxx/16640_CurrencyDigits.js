// Module ID: 16640
// Function ID: 16641
// Name: CurrencyDigits
// Dependencies: [16618]
// Exports: CurrencyDigits

// Module 16640 (CurrencyDigits)
import ToString from "ToString" /* 16618 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
