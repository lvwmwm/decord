// Module ID: 16196
// Function ID: 16197
// Name: CurrencyDigits
// Dependencies: [16174]
// Exports: CurrencyDigits

// Module 16196 (CurrencyDigits)
import ToString from "ToString" /* 16174 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
