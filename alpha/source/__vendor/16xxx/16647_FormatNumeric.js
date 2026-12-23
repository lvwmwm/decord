// Module ID: 16647
// Function ID: 16648
// Name: FormatNumeric
// Dependencies: [16648]
// Exports: FormatNumeric

// Module 16647 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16648 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
