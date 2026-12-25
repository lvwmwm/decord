// Module ID: 16658
// Function ID: 16659
// Name: FormatNumeric
// Dependencies: [16659]
// Exports: FormatNumeric

// Module 16658 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16659 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
