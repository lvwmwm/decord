// Module ID: 15876
// Function ID: 15877
// Name: FormatNumeric
// Dependencies: [15877]
// Exports: FormatNumeric

// Module 15876 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 15877 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
