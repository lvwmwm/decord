// Module ID: 16200
// Function ID: 16201
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16200 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
