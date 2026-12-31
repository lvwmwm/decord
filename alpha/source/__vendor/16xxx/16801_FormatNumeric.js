// Module ID: 16801
// Function ID: 16802
// Name: FormatNumeric
// Dependencies: [16802]
// Exports: FormatNumeric

// Module 16801 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16802 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
