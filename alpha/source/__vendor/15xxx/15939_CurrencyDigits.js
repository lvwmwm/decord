// Module ID: 15939
// Function ID: 15940
// Name: CurrencyDigits
// Dependencies: [15917]
// Exports: CurrencyDigits

// Module 15939 (CurrencyDigits)
import ToString from "ToString" /* 15917 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
