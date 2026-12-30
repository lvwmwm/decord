// Module ID: 16775
// Function ID: 16776
// Name: CurrencyDigits
// Dependencies: [16753]
// Exports: CurrencyDigits

// Module 16775 (CurrencyDigits)
import ToString from "ToString" /* 16753 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
