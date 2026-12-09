// Module ID: 16072
// Function ID: 16073
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16072 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
