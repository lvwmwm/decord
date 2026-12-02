// Module ID: 15732
// Function ID: 15733
// Name: FormatNumeric
// Dependencies: [15733]
// Exports: FormatNumeric

// Module 15732 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 15733 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
