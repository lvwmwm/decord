// Module ID: 16522
// Function ID: 16523
// Name: FormatNumeric
// Dependencies: [16523]
// Exports: FormatNumeric

// Module 16522 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16523 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
