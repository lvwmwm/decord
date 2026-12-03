// Module ID: 15875
// Function ID: 15876
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 15875 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
