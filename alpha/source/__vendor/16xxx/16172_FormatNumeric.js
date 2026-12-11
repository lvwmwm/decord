// Module ID: 16172
// Function ID: 16173
// Name: FormatNumeric
// Dependencies: [16173]
// Exports: FormatNumeric

// Module 16172 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16173 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
