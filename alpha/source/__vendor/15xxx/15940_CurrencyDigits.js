// Module ID: 15940
// Function ID: 15941
// Name: CurrencyDigits
// Dependencies: [15918]
// Exports: CurrencyDigits

// Module 15940 (CurrencyDigits)
import ToString from "ToString" /* 15918 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
