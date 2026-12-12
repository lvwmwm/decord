// Module ID: 16195
// Function ID: 16196
// Name: CurrencyDigits
// Dependencies: [16173]
// Exports: CurrencyDigits

// Module 16195 (CurrencyDigits)
import ToString from "ToString" /* 16173 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
