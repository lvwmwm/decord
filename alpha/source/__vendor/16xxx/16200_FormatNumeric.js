// Module ID: 16200
// Function ID: 16201
// Name: FormatNumeric
// Dependencies: [16201]
// Exports: FormatNumeric

// Module 16200 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16201 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
