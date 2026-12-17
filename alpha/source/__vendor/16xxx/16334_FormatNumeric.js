// Module ID: 16334
// Function ID: 16335
// Name: FormatNumeric
// Dependencies: [16335]
// Exports: FormatNumeric

// Module 16334 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16335 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
