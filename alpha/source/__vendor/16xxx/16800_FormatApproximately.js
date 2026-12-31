// Module ID: 16800
// Function ID: 16801
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16800 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
