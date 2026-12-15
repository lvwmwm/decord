// Module ID: 16199
// Function ID: 16200
// Name: CurrencyDigits
// Dependencies: [16177]
// Exports: CurrencyDigits

// Module 16199 (CurrencyDigits)
import ToString from "ToString" /* 16177 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
