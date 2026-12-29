// Module ID: 16717
// Function ID: 16718
// Name: FormatNumeric
// Dependencies: [16718]
// Exports: FormatNumeric

// Module 16717 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16718 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
