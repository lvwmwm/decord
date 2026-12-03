// Module ID: 15871
// Function ID: 15872
// Name: CurrencyDigits
// Dependencies: [15849]
// Exports: CurrencyDigits

// Module 15871 (CurrencyDigits)
import ToString from "ToString" /* 15849 */;


export function CurrencyDigits(currency, currencyDigitsData) {
  currencyDigitsData = currencyDigitsData.currencyDigitsData;
  let num = 2;
  if (ToString.HasOwnProperty(currencyDigitsData, currency)) {
    num = currencyDigitsData[currency];
  }
  return num;
}
