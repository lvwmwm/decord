// Module ID: 15944
// Function ID: 15945
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 15944 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
