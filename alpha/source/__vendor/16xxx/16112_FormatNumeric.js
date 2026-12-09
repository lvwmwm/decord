// Module ID: 16112
// Function ID: 16113
// Name: FormatNumeric
// Dependencies: [16113]
// Exports: FormatNumeric

// Module 16112 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16113 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
