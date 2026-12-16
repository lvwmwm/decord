// Module ID: 16294
// Function ID: 16295
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16294 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
