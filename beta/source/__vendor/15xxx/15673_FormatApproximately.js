// Module ID: 15673
// Function ID: 15674
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 15673 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
