// Module ID: 16071
// Function ID: 16072
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16071 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
