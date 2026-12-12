// Module ID: 16199
// Function ID: 16200
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16199 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
