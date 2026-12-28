// Module ID: 16665
// Function ID: 16666
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16665 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
