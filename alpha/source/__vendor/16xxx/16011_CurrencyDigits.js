// Module ID: 16011
// Function ID: 16012
// Name: CurrencyDigits
// Dependencies: [15989]
// Exports: CurrencyDigits

// Module 16011 (CurrencyDigits)
import ToString from "ToString" /* 15989 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
