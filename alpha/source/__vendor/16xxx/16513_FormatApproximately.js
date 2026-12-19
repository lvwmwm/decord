// Module ID: 16513
// Function ID: 16514
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16513 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
