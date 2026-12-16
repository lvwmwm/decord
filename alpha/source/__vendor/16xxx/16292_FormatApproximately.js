// Module ID: 16292
// Function ID: 16293
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16292 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
