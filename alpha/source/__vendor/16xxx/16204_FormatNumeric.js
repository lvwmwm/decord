// Module ID: 16204
// Function ID: 16205
// Name: FormatNumeric
// Dependencies: [16205]
// Exports: FormatNumeric

// Module 16204 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16205 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
