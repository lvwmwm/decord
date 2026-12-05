// Module ID: 16016
// Function ID: 16017
// Name: FormatNumeric
// Dependencies: [16017]
// Exports: FormatNumeric

// Module 16016 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16017 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
