// Module ID: 16716
// Function ID: 16717
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16716 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
