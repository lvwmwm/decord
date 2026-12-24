// Module ID: 16656
// Function ID: 16657
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16656 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
