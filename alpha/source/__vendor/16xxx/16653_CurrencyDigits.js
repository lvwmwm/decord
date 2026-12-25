// Module ID: 16653
// Function ID: 16654
// Name: CurrencyDigits
// Dependencies: [16631]
// Exports: CurrencyDigits

// Module 16653 (CurrencyDigits)
import ToString from "ToString" /* 16631 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
