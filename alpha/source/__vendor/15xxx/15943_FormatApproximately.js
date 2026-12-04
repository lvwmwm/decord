// Module ID: 15943
// Function ID: 15944
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 15943 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
