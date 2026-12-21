// Module ID: 16521
// Function ID: 16522
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16521 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
