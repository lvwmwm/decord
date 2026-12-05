// Module ID: 16015
// Function ID: 16016
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16015 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
