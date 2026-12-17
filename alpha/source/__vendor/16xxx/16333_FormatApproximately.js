// Module ID: 16333
// Function ID: 16334
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16333 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
