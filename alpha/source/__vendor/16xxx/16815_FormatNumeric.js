// Module ID: 16815
// Function ID: 16816
// Name: FormatNumeric
// Dependencies: [16816]
// Exports: FormatNumeric

// Module 16815 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16816 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
