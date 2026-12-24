// Module ID: 16657
// Function ID: 16658
// Name: FormatNumeric
// Dependencies: [16658]
// Exports: FormatNumeric

// Module 16657 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16658 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
