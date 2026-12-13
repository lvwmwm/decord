// Module ID: 16201
// Function ID: 16202
// Name: FormatNumeric
// Dependencies: [16202]
// Exports: FormatNumeric

// Module 16201 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16202 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
