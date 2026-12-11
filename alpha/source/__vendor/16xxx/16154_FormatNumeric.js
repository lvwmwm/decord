// Module ID: 16154
// Function ID: 16155
// Name: FormatNumeric
// Dependencies: [16155]
// Exports: FormatNumeric

// Module 16154 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16155 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
