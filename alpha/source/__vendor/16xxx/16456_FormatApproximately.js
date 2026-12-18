// Module ID: 16456
// Function ID: 16457
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16456 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
