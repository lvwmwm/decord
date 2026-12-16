// Module ID: 16073
// Function ID: 16074
// Name: FormatNumeric
// Dependencies: [16074]
// Exports: FormatNumeric

// Module 16073 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16074 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
