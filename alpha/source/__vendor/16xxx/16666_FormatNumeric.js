// Module ID: 16666
// Function ID: 16667
// Name: FormatNumeric
// Dependencies: [16667]
// Exports: FormatNumeric

// Module 16666 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16667 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
