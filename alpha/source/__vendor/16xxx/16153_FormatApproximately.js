// Module ID: 16153
// Function ID: 16154
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16153 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
