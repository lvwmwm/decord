// Module ID: 16295
// Function ID: 16296
// Name: FormatNumeric
// Dependencies: [16296]
// Exports: FormatNumeric

// Module 16295 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16296 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
