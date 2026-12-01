// Module ID: 15675
// Function ID: 15676
// Name: FormatNumeric
// Dependencies: [15676]
// Exports: FormatNumeric

// Module 15675 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 15676 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
