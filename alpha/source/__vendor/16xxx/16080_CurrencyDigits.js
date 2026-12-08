// Module ID: 16080
// Function ID: 16081
// Name: CurrencyDigits
// Dependencies: [16058]
// Exports: CurrencyDigits

// Module 16080 (CurrencyDigits)
import ToString from "ToString" /* 16058 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
