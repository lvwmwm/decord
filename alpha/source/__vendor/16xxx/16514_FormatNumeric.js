// Module ID: 16514
// Function ID: 16515
// Name: FormatNumeric
// Dependencies: [16515]
// Exports: FormatNumeric

// Module 16514 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16515 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
