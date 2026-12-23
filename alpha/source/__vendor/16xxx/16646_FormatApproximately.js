// Module ID: 16646
// Function ID: 16647
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16646 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
