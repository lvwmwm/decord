// Module ID: 16657
// Function ID: 16658
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16657 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
