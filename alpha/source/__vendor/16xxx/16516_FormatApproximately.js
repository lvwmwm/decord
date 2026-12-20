// Module ID: 16516
// Function ID: 16517
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16516 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
