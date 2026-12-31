// Module ID: 16796
// Function ID: 16797
// Name: CurrencyDigits
// Dependencies: [16774]
// Exports: CurrencyDigits

// Module 16796 (CurrencyDigits)
import ToString from "ToString" /* 16774 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
