// Module ID: 16814
// Function ID: 16815
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16814 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
