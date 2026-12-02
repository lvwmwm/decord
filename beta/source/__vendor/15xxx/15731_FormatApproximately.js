// Module ID: 15731
// Function ID: 15732
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 15731 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
