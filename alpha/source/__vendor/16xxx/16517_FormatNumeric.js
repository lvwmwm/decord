// Module ID: 16517
// Function ID: 16518
// Name: FormatNumeric
// Dependencies: [16518]
// Exports: FormatNumeric

// Module 16517 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16518 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
