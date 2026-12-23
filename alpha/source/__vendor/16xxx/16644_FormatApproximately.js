// Module ID: 16644
// Function ID: 16645
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16644 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
