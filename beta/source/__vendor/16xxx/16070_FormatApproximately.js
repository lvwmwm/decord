// Module ID: 16070
// Function ID: 16071
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16070 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
