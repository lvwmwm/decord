// Module ID: 16457
// Function ID: 16458
// Name: FormatNumeric
// Dependencies: [16458]
// Exports: FormatNumeric

// Module 16457 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16458 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
