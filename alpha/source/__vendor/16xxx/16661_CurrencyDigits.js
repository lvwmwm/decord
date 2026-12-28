// Module ID: 16661
// Function ID: 16662
// Name: CurrencyDigits
// Dependencies: [16639]
// Exports: CurrencyDigits

// Module 16661 (CurrencyDigits)
import ToString from "ToString" /* 16639 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
