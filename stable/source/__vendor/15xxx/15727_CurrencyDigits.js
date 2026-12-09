// Module ID: 15727
// Function ID: 15728
// Name: CurrencyDigits
// Dependencies: [15705]
// Exports: CurrencyDigits

// Module 15727 (CurrencyDigits)
import ToString from "ToString" /* 15705 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
