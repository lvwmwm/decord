// Module ID: 16085
// Function ID: 16086
// Name: FormatNumeric
// Dependencies: [16086]
// Exports: FormatNumeric

// Module 16085 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16086 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
