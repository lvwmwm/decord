// Module ID: 16642
// Function ID: 16643
// Name: CurrencyDigits
// Dependencies: [16620]
// Exports: CurrencyDigits

// Module 16642 (CurrencyDigits)
import ToString from "ToString" /* 16620 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
